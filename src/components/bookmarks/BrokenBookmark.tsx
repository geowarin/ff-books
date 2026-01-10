import { AlertTriangle, ExternalLink } from "lucide-react";
import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";

interface BrokenBookmarkProps {
	bookmark: FirefoxBookmark & { metadata: CacheEntry | null };
}

export function BrokenBookmark({ bookmark }: BrokenBookmarkProps) {
	const hostname = new URL(bookmark.url).hostname;

	return (
		<a
			href={bookmark.url}
			target="_blank"
			rel="noopener noreferrer"
			className="group p-4 bg-red-950/20 border border-red-900/30 rounded-xl hover:bg-red-900/30 hover:border-red-500/50 transition-all duration-300 flex flex-col justify-between h-full"
		>
			<div>
				<div className="flex items-start justify-between mb-3">
					<div className="p-2 bg-red-500/10 rounded-lg group-hover:bg-red-500/20 transition-colors">
						<AlertTriangle size={20} className="text-red-400" />
					</div>
					<ExternalLink
						size={16}
						className="text-red-900 group-hover:text-red-400 transition-colors"
					/>
				</div>
				<h3 className="font-semibold text-red-200 mb-1 line-clamp-2 group-hover:text-red-100">
					{bookmark.title}
				</h3>
				<p className="text-[10px] text-red-900/70 font-mono mt-1 truncate">
					{bookmark.url}
				</p>
				<p className="text-xs text-red-400/60 mt-2">
					Metadata could not be retrieved
				</p>
			</div>

			<div className="mt-4 pt-3 border-t border-red-900/20 flex items-center justify-between gap-2">
				<span className="text-[10px] text-red-900/60 truncate font-mono">
					{hostname}
				</span>
				<span className="text-[10px] text-red-900/40 truncate max-w-[100px]">
					{bookmark.fullPath}
				</span>
			</div>
		</a>
	);
}
