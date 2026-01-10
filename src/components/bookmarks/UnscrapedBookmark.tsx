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
			className="group p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:bg-neutral-800/80 hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between h-full"
		>
			<div>
				<div className="flex items-start justify-between mb-3">
					<div className="p-2 bg-neutral-800 rounded-lg group-hover:bg-neutral-700 transition-colors">
						<Bookmark size={20} className="text-neutral-400" />
					</div>
					<ExternalLink
						size={16}
						className="text-neutral-600 group-hover:text-neutral-400 transition-colors"
					/>
				</div>
				<h3 className="font-semibold text-neutral-200 mb-1 line-clamp-2 group-hover:text-white">
					{bookmark.title}
				</h3>
				<p className="text-[10px] text-neutral-500 font-mono mt-1 truncate">
					{bookmark.url}
				</p>
			</div>

			<div className="mt-4 pt-3 border-t border-neutral-800/50 flex items-center justify-between gap-2">
				<span className="text-[10px] text-neutral-500 truncate font-mono">
					{hostname}
				</span>
				<span className="text-[10px] text-neutral-600 truncate max-w-[100px]">
					{bookmark.fullPath}
				</span>
			</div>
		</a>
	);
}
