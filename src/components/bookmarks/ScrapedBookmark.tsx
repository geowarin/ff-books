import { ExternalLink, Globe } from "lucide-react";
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
		<a
			href={bookmark.url}
			target="_blank"
			rel="noopener noreferrer"
			className="group p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800/80 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between h-full shadow-lg hover:shadow-emerald-500/10"
		>
			<div>
				<div className="flex items-start justify-between mb-3">
					<div className="p-2 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
						{metascraperData.logo ? (
							<img
								src={metascraperData.logo}
								alt=""
								className="w-5 h-5 object-contain"
							/>
						) : (
							<Globe size={20} className="text-emerald-400" />
						)}
					</div>
					<ExternalLink
						size={16}
						className="text-zinc-600 group-hover:text-zinc-400 transition-colors"
					/>
				</div>

				{metascraperData.image && (
					<div className="mb-3 rounded-lg overflow-hidden h-32 w-full">
						<img
							src={metascraperData.image}
							alt=""
							className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
						/>
					</div>
				)}

				<h3 className="font-bold text-zinc-100 mb-1 line-clamp-2 group-hover:text-emerald-300">
					{metascraperData.title || bookmark.title}
				</h3>

				<p className="text-xs text-zinc-400 line-clamp-2 mt-1 min-h-[2.5rem]">
					{metascraperData.description}
				</p>
			</div>

			<div className="mt-4 pt-3 border-t border-zinc-800/50 flex items-center justify-between gap-2">
				<span className="text-[10px] text-zinc-500 truncate font-mono">
					{hostname}
				</span>
				<span className="text-[10px] text-zinc-600 truncate max-w-[100px]">
					{bookmark.fullPath}
				</span>
			</div>
		</a>
	);
}
