import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { BookmarkList } from "@/components/index/BookmarkList.tsx";
import { FilterControls } from "@/components/index/FilterControls.tsx";
import { SearchBar } from "@/components/index/SearchBar.tsx";
import {
	filterAndSortBookmarks,
	type SortOption,
	type TypeOption,
} from "@/lib/bookmarks/filter.ts";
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

		return bookmarks.map((b) => ({
			...b,
			metadata: cache[b.url] ?? null,
		}));
	} catch (e) {
		console.error("Failed to get bookmarks", e);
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
	} = Route.useSearch();
	const navigate = useNavigate({ from: Route.fullPath });

	function updateSearch(
		updates: Partial<z.infer<typeof bookmarksSearchSchema>>,
	) {
		navigate({
			search: (prev) => ({
				...prev,
				...updates,
			}),
			replace: true,
		});
	}

	const filteredBookmarks = filterAndSortBookmarks(bookmarks, {
		searchQuery,
		sort: sort as SortOption,
		type: type as TypeOption,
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
						<SearchBar
							value={searchQuery}
							onChange={(value) => {
								updateSearch({ q: value });
							}}
						/>
						<FilterControls
							sort={sort}
							onSortChange={(value: SortOption) => {
								updateSearch({ sort: value });
							}}
							type={type}
							onTypeChange={(value: TypeOption) => {
								updateSearch({ type: value });
							}}
						/>
					</div>
				</div>
			</header>

			<BookmarkList
				bookmarks={filteredBookmarks}
				searchQuery={searchQuery}
				type={type}
			/>
		</main>
	);
}
