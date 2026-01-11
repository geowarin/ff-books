import { ExternalLink, Globe } from "lucide-react";
import { RescrapeButton } from "./RescrapeButton.tsx";
import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";

interface ScrapedBookmarkProps {
	bookmark: FirefoxBookmark & { metadata: CacheEntry | null };
}

export function ScrapedBookmark({ bookmark }: ScrapedBookmarkProps) {
	const { metascraperData } = bookmark.metadata!;
	if (!metascraperData) return null;

	const hostname = new URL(bookmark.url).hostname;

	return (
		<div className="group p-4 bg-gray-900 border border-gray-800 rounded-lg hover:border-gray-700 transition-colors flex flex-col justify-between h-full relative">
			<a
				href={bookmark.url}
				target="_blank"
				rel="noopener noreferrer"
				className="absolute inset-0 z-0"
				aria-label={`Open ${metascraperData.title ?? bookmark.title}`}
			/>
			<div className="relative z-10 pointer-events-none flex flex-col h-full">
				<div className="flex items-start justify-between mb-3">
					<div className="p-2 bg-gray-800 rounded group-hover:bg-gray-700 transition-colors">
						{metascraperData.logo ? (
							<img
								src={metascraperData.logo}
								alt=""
								className="w-4 h-4 object-contain"
							/>
						) : (
							<Globe size={18} className="text-gray-400" />
						)}
					</div>
					<div className="flex items-center gap-2 pointer-events-auto">
						<RescrapeButton urls={[bookmark.url]} />
						<ExternalLink
							size={14}
							className="text-gray-600 group-hover:text-gray-400 transition-colors"
						/>
					</div>
				</div>

				{metascraperData.image && (
					<div className="mb-3 rounded overflow-hidden h-32 w-full border border-gray-800">
						<img
							src={metascraperData.image}
							alt=""
							className="w-full h-full object-cover"
						/>
					</div>
				)}

				<h3 className="font-semibold text-gray-100 mb-1 line-clamp-2">
					{metascraperData.title ?? bookmark.title}
				</h3>

				<p className="text-xs text-gray-400 line-clamp-2 mt-1 min-h-[2.5rem]">
					{metascraperData.description}
				</p>

				<div className="mt-auto pt-3 border-t border-gray-800/50 flex items-center justify-between gap-2">
					<span className="text-[10px] text-gray-500 truncate font-mono">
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
