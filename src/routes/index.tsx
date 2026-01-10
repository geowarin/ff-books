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
		const bookmarks = getFirefoxBookmarks(dbPath)
			.filter((b) => b.fullPath.startsWith("menu/Other Bookmarks"))
			.map((b) => ({
				...b,
				fullPath: b.fullPath.replace("menu/Other Bookmarks", ""),
			}));
		const cache = getCache();

		enrichBookmarks(bookmarks);

		// Merge cached data for the UI
		return bookmarks.map((b) => ({
			...b,
			metadata: cache[b.url] || null,
		}));
	} catch (e) {
		console.error(e);
		throw e;
	}
});

const bookmarksSearchSchema = z.object({
	q: z.string().optional().catch(""),
});

export const Route = createFileRoute("/")({
	component: App,
	validateSearch: (search) => bookmarksSearchSchema.parse(search),
	loader: async () => await getBookmarks(),
	staleTime: 60_000,
});

function App() {
	const bookmarks = Route.useLoaderData();
	const { q: searchQuery = "" } = Route.useSearch();
	const navigate = useNavigate({ from: Route.fullPath });

	const filteredBookmarks = bookmarks.filter((bookmark) => {
		const searchLower = searchQuery.toLowerCase();
		return (
			bookmark.title?.toLowerCase().includes(searchLower) ||
			bookmark.url?.toLowerCase().includes(searchLower)
		);
	});

	return (
		<main className="max-w-7xl mx-auto p-6">
			<header className="mb-10">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
					<div>
						<h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
							Firefox Bookmarks
						</h1>
						<p className="text-gray-400 text-lg">
							Manage and explore your saved bookmarks with rich metadata.
						</p>
					</div>
					<div className="relative w-full md:w-96">
						<Search
							className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
							size={20}
						/>
						<input
							type="text"
							placeholder="Search bookmarks by title or URL..."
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
							className="w-full bg-gray-900 border border-gray-800 rounded-2xl py-3 pl-12 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all shadow-inner"
						/>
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
						{searchQuery
							? "No bookmarks match your search"
							: "No bookmarks found"}
					</p>
				</div>
			)}
		</main>
	);
}
