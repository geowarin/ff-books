import { Bookmark } from "lucide-react";
import { BookmarkItem } from "@/components/bookmarks/BookmarkItem.tsx";
import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";

interface BookmarkListProps {
	bookmarks: (FirefoxBookmark & { metadata: CacheEntry | null })[];
	searchQuery: string;
	type: string;
}

export function BookmarkList({
	bookmarks,
	searchQuery,
	type,
}: BookmarkListProps) {
	if (bookmarks.length === 0) {
		return (
			<div className="text-center py-20 bg-gray-900 rounded-2xl border border-dashed border-gray-800">
				<Bookmark size={48} className="mx-auto text-gray-700 mb-4" />
				<p className="text-gray-500">
					{searchQuery || type !== "all"
						? "No bookmarks match your filters"
						: "No bookmarks found"}
				</p>
			</div>
		);
	}

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
			{bookmarks.map((bookmark) => (
				<BookmarkItem
					key={`${bookmark.fullPath}_${bookmark.url}`}
					bookmark={bookmark}
				/>
			))}
		</div>
	);
}
