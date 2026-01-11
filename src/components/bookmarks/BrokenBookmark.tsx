import { AlertTriangle, ExternalLink } from "lucide-react";
import { RescrapeButton } from "./RescrapeButton.tsx";
import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";

interface BrokenBookmarkProps {
	bookmark: FirefoxBookmark & { metadata: CacheEntry | null };
}

export function BrokenBookmark({ bookmark }: BrokenBookmarkProps) {
	const hostname = new URL(bookmark.url).hostname;

	return (
		<div className="group p-4 bg-gray-900 border border-red-900/30 rounded-lg hover:border-red-900/60 transition-colors flex flex-col justify-between h-full relative">
			<a
				href={bookmark.url}
				target="_blank"
				rel="noopener noreferrer"
				className="absolute inset-0 z-0"
				aria-label={`Open ${bookmark.title}`}
			/>
			<div className="relative z-10 pointer-events-none flex flex-col h-full">
				<div className="flex items-start justify-between mb-3">
					<div className="p-2 bg-red-900/10 rounded group-hover:bg-red-900/20 transition-colors">
						<AlertTriangle size={18} className="text-red-500/70" />
					</div>
					<div className="flex items-center gap-2 pointer-events-auto">
						<RescrapeButton urls={[bookmark.url]} />
						<ExternalLink
							size={14}
							className="text-gray-600 group-hover:text-gray-400 transition-colors"
						/>
					</div>
				</div>
				<h3 className="font-semibold text-gray-200 mb-1 line-clamp-2">
					{bookmark.title}
				</h3>
				<p className="text-[10px] text-gray-600 font-mono mt-1 truncate">
					{bookmark.url}
				</p>
				<p className="text-xs text-gray-500 mt-2">
					Metadata could not be retrieved
				</p>

				<div className="mt-auto pt-3 border-t border-gray-800/50 flex items-center justify-between gap-2">
					<span className="text-[10px] text-gray-600 truncate font-mono">
						{hostname}
					</span>
					<span className="text-[10px] text-gray-600 truncate max-w-[100px]">
						{bookmark.fullPath}
					</span>
				</div>
			</div>
		</div>
	);
}
