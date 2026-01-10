import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";

export type BookmarkWithMetadata = FirefoxBookmark & {
	metadata: CacheEntry | null;
};

export type SortOption = "alphabetical" | "stars" | "dateAdded" | "lastUpdated";
export type TypeOption = "all" | "github" | "website" | "broken" | "unscraped";

interface FilterOptions {
	searchQuery: string;
	sort: SortOption;
	type: TypeOption;
}

export function filterAndSortBookmarks(
	bookmarks: BookmarkWithMetadata[],
	{ searchQuery, sort, type }: FilterOptions,
) {
	const searchLower = searchQuery.toLowerCase();

	return bookmarks
		.filter((bookmark) => {
			const matchesSearch =
				!searchQuery ||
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

			return matchesSearch && matchesType;
		})
		.sort((a, b) => {
			if (sort === "alphabetical") {
				return (a.title ?? "").localeCompare(b.title ?? "");
			}
			if (sort === "stars") {
				return (
					(b.metadata?.repoInfo?.stars ?? 0) -
					(a.metadata?.repoInfo?.stars ?? 0)
				);
			}
			if (sort === "dateAdded") {
				return b.dateAdded - a.dateAdded;
			}
			if (sort === "lastUpdated") {
				const dateA = a.metadata?.repoInfo?.lastUpdated ?? "";
				const dateB = b.metadata?.repoInfo?.lastUpdated ?? "";
				return dateB.localeCompare(dateA);
			}
			return 0;
		});
}
