import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Bookmark, Search } from "lucide-react";
import { z } from "zod";
import { BookmarkItem } from "@/components/bookmarks/BookmarkItem.tsx";
import { getCache } from "@/lib/cache/cache.ts";
import { enrichBookmarks } from "@/lib/cache/enrich.ts";
import { getFirefoxBookmarks } from "@/lib/firefox/getFirefoxBookmarks.ts";
import { getFirefoxDb } from "@/lib/firefox/getFirefoxDb.ts";

const getBookmarks = createServerFn({ method: "GET" }).handler(async () => {
	try {
		const dbPath = await getFirefoxDb();
		const bookmarks = getFirefoxBookmarks(dbPath).map((b) => ({
			...b,
			fullPath: b.fullPath.replace(/^(menu|toolbar|unfiled|mobile)\//, ""),
		}));
		const cache = getCache();

		enrichBookmarks(bookmarks);

		// Merge cached data for the UI
		return bookmarks.map((b) => ({
			...b,
			metadata: cache[b.url] || null,
		}));
	} catch (e) {
		throw e;
	}
});

const bookmarksSearchSchema = z.object({
	q: z.string().optional().catch(""),
	sort: z
		.enum(["alphabetical", "stars", "dateAdded", "lastUpdated"])
		.optional()
		.catch("dateAdded"),
	type: z
		.enum(["all", "github", "website", "broken", "unscraped"])
		.optional()
		.catch("all"),
	language: z.string().optional().catch(""),
});

export const Route = createFileRoute("/")({
	component: App,
	validateSearch: (search) => bookmarksSearchSchema.parse(search),
	loader: async () => await getBookmarks(),
	staleTime: 60_000,
});

function App() {
	const bookmarks = Route.useLoaderData();
	const {
		q: searchQuery = "",
		sort = "dateAdded",
		type = "all",
		language = "",
	} = Route.useSearch();
	const navigate = useNavigate({ from: Route.fullPath });

	const languages = Array.from(
		new Set(
			bookmarks
				.map((b) => b.metadata?.repoInfo?.language)
				.filter(Boolean) as string[],
		),
	).sort();

	const filteredBookmarks = bookmarks
		.filter((bookmark) => {
			const searchLower = searchQuery.toLowerCase();
			const matchesSearch =
				bookmark.title?.toLowerCase().includes(searchLower) ||
				bookmark.url?.toLowerCase().includes(searchLower) ||
				bookmark.metadata?.repoInfo?.description
					?.toLowerCase()
					.includes(searchLower) ||
				bookmark.metadata?.repoInfo?.tags.some((t) =>
					t.toLowerCase().includes(searchLower),
				);

			const matchesType =
				type === "all" ||
				(type === "github" && !!bookmark.metadata?.repoInfo) ||
				(type === "website" &&
					!!bookmark.metadata?.metascraperData &&
					!bookmark.metadata?.repoInfo) ||
				(type === "broken" &&
					!!bookmark.metadata &&
					!bookmark.metadata.repoInfo &&
					!bookmark.metadata.metascraperData) ||
				(type === "unscraped" && !bookmark.metadata);

			const matchesLanguage =
				!language || bookmark.metadata?.repoInfo?.language === language;

			return matchesSearch && matchesType && matchesLanguage;
		})
		.sort((a, b) => {
			if (sort === "alphabetical") {
				return (a.title || "").localeCompare(b.title || "");
			}
			if (sort === "stars") {
				return (
					(b.metadata?.repoInfo?.stars || 0) -
					(a.metadata?.repoInfo?.stars || 0)
				);
			}
			if (sort === "dateAdded") {
				return b.dateAdded - a.dateAdded;
			}
			if (sort === "lastUpdated") {
				const dateA = a.metadata?.repoInfo?.lastUpdated || "";
				const dateB = b.metadata?.repoInfo?.lastUpdated || "";
				return dateB.localeCompare(dateA);
			}
			return 0;
		});

	return (
		<main className="max-w-7xl mx-auto p-6">
			<header className="mb-10">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
					<div>
						<h1 className="text-3xl font-bold text-gray-100 mb-1">
							Firefox Bookmarks
						</h1>
						<p className="text-gray-500">Explore and manage your bookmarks.</p>
					</div>
					<div className="flex flex-col gap-4 w-full md:w-auto">
						<div className="relative w-full md:w-96">
							<Search
								className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
								size={20}
							/>
							<input
								type="text"
								placeholder="Search bookmarks..."
								value={searchQuery}
								onChange={(e) => {
									navigate({
										search: (prev) => ({
											...prev,
											q: e.target.value || undefined,
										}),
										replace: true,
									});
								}}
								className="w-full bg-gray-900 border border-gray-800 rounded-lg py-2.5 pl-11 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
							/>
						</div>
						<div className="flex flex-wrap gap-2">
							<select
								value={sort}
								onChange={(e) => {
									navigate({
										search: (prev) => ({
											...prev,
											sort: e.target.value as any,
										}),
										replace: true,
									});
								}}
								className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
							>
								<option value="dateAdded">Recently Added</option>
								<option value="alphabetical">Alphabetical</option>
								<option value="stars">Most Stars</option>
								<option value="lastUpdated">Recently Updated (GitHub)</option>
							</select>

							<select
								value={type}
								onChange={(e) => {
									navigate({
										search: (prev) => ({
											...prev,
											type: e.target.value as any,
										}),
										replace: true,
									});
								}}
								className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
							>
								<option value="all">All Types</option>
								<option value="github">GitHub</option>
								<option value="website">Websites</option>
								<option value="broken">Broken</option>
								<option value="unscraped">Unscraped</option>
							</select>

							{languages.length > 0 && (
								<select
									value={language}
									onChange={(e) => {
										navigate({
											search: (prev) => ({
												...prev,
												language: e.target.value || undefined,
											}),
											replace: true,
										});
									}}
									className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
								>
									<option value="">All Languages</option>
									{languages.map((lang) => (
										<option key={lang} value={lang}>
											{lang}
										</option>
									))}
								</select>
							)}
						</div>
					</div>
				</div>
			</header>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
				{filteredBookmarks.map((bookmark) => (
					<BookmarkItem
						key={`${bookmark.fullPath}_${bookmark.url}`}
						bookmark={bookmark}
					/>
				))}
			</div>

			{filteredBookmarks.length === 0 && (
				<div className="text-center py-20 bg-gray-900 rounded-2xl border border-dashed border-gray-800">
					<Bookmark size={48} className="mx-auto text-gray-700 mb-4" />
					<p className="text-gray-500">
						{searchQuery || type !== "all" || language
							? "No bookmarks match your filters"
							: "No bookmarks found"}
					</p>
				</div>
			)}
		</main>
	);
}
