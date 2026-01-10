import { Bookmark, ExternalLink } from "lucide-react";
import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";

interface UnscrapedBookmarkProps {
	bookmark: FirefoxBookmark & { metadata: CacheEntry | null };
}

export function UnscrapedBookmark({ bookmark }: UnscrapedBookmarkProps) {
	const hostname = new URL(bookmark.url).hostname;

	return (
		<a
			href={bookmark.url}
			target="_blank"
			rel="noopener noreferrer"
			className="group p-4 bg-gray-900 border border-gray-800 rounded-lg hover:border-gray-700 transition-colors flex flex-col justify-between h-full"
		>
			<div>
				<div className="flex items-start justify-between mb-3">
					<div className="p-2 bg-gray-800 rounded group-hover:bg-gray-700 transition-colors">
						<Bookmark size={18} className="text-gray-400" />
					</div>
					<ExternalLink
						size={14}
						className="text-gray-600 group-hover:text-gray-400 transition-colors"
					/>
				</div>
				<h3 className="font-semibold text-gray-200 mb-1 line-clamp-2">
					{bookmark.title}
				</h3>
				<p className="text-[10px] text-gray-600 font-mono mt-1 truncate">
					{bookmark.url}
				</p>
			</div>

			<div className="mt-4 pt-3 border-t border-gray-800/50 flex items-center justify-between gap-2">
				<span className="text-[10px] text-gray-500 truncate font-mono">
					{hostname}
				</span>
				<span className="text-[10px] text-gray-600 truncate max-w-[100px]">
					{bookmark.fullPath}
				</span>
			</div>
		</a>
	);
}
