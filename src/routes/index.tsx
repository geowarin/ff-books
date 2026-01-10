import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Bookmark, ExternalLink, Search } from "lucide-react";
import { z } from "zod";
import { getCache } from "@/lib/cache/cache.ts";
import { enrichBookmarks } from "@/lib/cache/enrich.ts";
import { getFirefoxBookmarks } from "@/lib/firefox/getFirefoxBookmarks.ts";
import { getFirefoxDb } from "@/lib/firefox/getFirefoxDb.ts";

const getBookmarks = createServerFn({ method: "GET" }).handler(async () => {
	try {
		const dbPath = await getFirefoxDb();
		const bookmarks = getFirefoxBookmarks(dbPath);
		const cache = getCache();

		// Trigger enrichment for up to 5 new bookmarks per page load
		enrichBookmarks(bookmarks, 5);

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
		<main className="max-w-4xl mx-auto p-6">
			<header className="mb-8">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
					<div>
						<h2 className="text-3xl font-bold text-white mb-2">
							Firefox Bookmarks
						</h2>
						<p className="text-gray-400">Your saved bookmarks from Firefox</p>
					</div>
					<div className="relative w-full md:w-72">
						<Search
							className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
							size={18}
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
							className="w-full bg-gray-900 border border-gray-800 rounded-xl py-2 pl-10 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
						/>
					</div>
				</div>
			</header>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{filteredBookmarks.map((bookmark) => (
					<a
						key={`${bookmark.fullPath}_${bookmark.url}`}
						href={bookmark.url}
						target="_blank"
						rel="noopener noreferrer"
						className="group p-4 bg-gray-900 border border-gray-800 rounded-xl hover:bg-gray-800 hover:border-gray-700 transition-all duration-200 flex flex-col justify-between h-full"
					>
						<div>
							<div className="flex items-start justify-between mb-2">
								<div className="p-2 bg-gray-800 rounded-lg group-hover:bg-cyan-900/50 transition-colors">
									<Bookmark size={20} className="text-cyan-400" />
								</div>
								<div className="flex items-center gap-2">
									{bookmark.metadata?.repoInfo && (
										<span className="text-[10px] font-medium bg-cyan-900/30 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-800/50">
											{bookmark.metadata.repoInfo.stars.toLocaleString()} ★
										</span>
									)}
									<ExternalLink
										size={16}
										className="text-gray-600 group-hover:text-gray-400 transition-colors"
									/>
								</div>
							</div>
							<h3 className="font-semibold text-gray-100 mb-1 line-clamp-2 group-hover:text-white">
								{bookmark.title}
							</h3>
							{bookmark.metadata?.metascraperData?.description && (
								<p className="text-xs text-gray-400 line-clamp-2 mt-1">
									{bookmark.metadata.metascraperData.description}
								</p>
							)}
							{bookmark.metadata?.repoInfo?.language && (
								<div className="mt-2 flex items-center gap-2">
									<span className="text-[10px] bg-gray-800 text-gray-300 px-1.5 py-0.5 rounded border border-gray-700">
										{bookmark.metadata.repoInfo.language}
									</span>
								</div>
							)}
						</div>
						<div className="mt-4 flex items-center justify-between gap-2">
							<span className="text-[10px] text-gray-500 truncate max-w-[200px] font-mono">
								{new URL(bookmark.url).hostname}
							</span>
							<span className="text-[10px] text-gray-600 truncate max-w-[150px]">
								{bookmark.fullPath}
							</span>
						</div>
					</a>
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
