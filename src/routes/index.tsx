import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Bookmark, ExternalLink, Search } from "lucide-react";
import { z } from "zod";
import { getFirefoxBookmarks } from "@/lib/firefox/getFirefoxBookmarks.ts";
import { getFirefoxDb } from "@/lib/firefox/getFirefoxDb.ts";

const getBookmarks = createServerFn({ method: "GET" }).handler(async () => {
	try {
		const dbPath = await getFirefoxDb();
		return getFirefoxBookmarks(dbPath);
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
								<div className="p-2 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
									<Bookmark size={20} className="text-cyan-400" />
								</div>
								<ExternalLink
									size={16}
									className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity"
								/>
							</div>
							<h3 className="font-semibold text-gray-100 mb-1 line-clamp-2 group-hover:text-white">
								{bookmark.title}
							</h3>
						</div>
						<div className="mt-4 flex items-center gap-2">
							<span className="text-xs text-gray-500 truncate max-w-[250px]">
								{bookmark.url}
							</span>
						</div>
						<div className="mt-4 flex items-center gap-2">
							<span className="text-xs text-gray-500 truncate max-w-[250px]">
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
