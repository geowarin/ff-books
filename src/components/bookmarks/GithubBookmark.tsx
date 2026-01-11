import { AlertTriangle, ExternalLink, Star, Terminal } from "lucide-react";
import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";
import { RescrapeButton } from "./RescrapeButton.tsx";

interface GithubBookmarkProps {
	bookmark: FirefoxBookmark & { metadata: CacheEntry | null };
}

export function GithubBookmark({ bookmark }: GithubBookmarkProps) {
	const { repoInfo, metascraperData } = bookmark.metadata!;
	if (!repoInfo) return null;

	const isStale =
		repoInfo.lastUpdated &&
		new Date(repoInfo.lastUpdated).getTime() <
			Date.now() - 365 * 24 * 60 * 60 * 1000;

	return (
		<div className="group p-4 bg-gray-900 border border-gray-800 rounded-lg hover:border-gray-700 transition-colors flex flex-col justify-between h-full relative">
			<a
				href={bookmark.url}
				target="_blank"
				rel="noopener noreferrer"
				className="absolute inset-0 z-0"
				aria-label={`Open ${repoInfo.name}`}
			/>
			<div className="relative z-10 pointer-events-none flex flex-col h-full">
				<div className="flex items-start justify-between mb-3">
					<div className="flex items-center gap-3">
						<div className="p-2 bg-gray-800 rounded group-hover:bg-gray-700 transition-colors">
							<Terminal size={18} className="text-gray-400" />
						</div>
						{isStale && (
							<div
								className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded text-[10px] font-bold border border-amber-500/20"
								title="Not updated in over a year"
							>
								<AlertTriangle size={10} />
								STALE
							</div>
						)}
					</div>
					<div className="flex items-center gap-2 pointer-events-auto">
						<RescrapeButton urls={[bookmark.url]} />
						<span className="text-[10px] font-bold text-gray-400 px-2 py-0.5 rounded border border-gray-800 flex items-center gap-1">
							<Star size={10} fill="currentColor" />
							{repoInfo.stars.toLocaleString()}
						</span>
						<ExternalLink
							size={14}
							className="text-gray-600 group-hover:text-gray-400 transition-colors"
						/>
					</div>
				</div>

				{metascraperData?.image && (
					<div className="mb-3 rounded overflow-hidden border border-gray-800">
						<img
							src={metascraperData.image}
							alt={repoInfo.name}
							className="w-full h-32 object-cover"
						/>
					</div>
				)}

				<h3 className="font-semibold text-gray-100 mb-1 line-clamp-1">
					{repoInfo.name}
				</h3>
				<p className="text-xs text-gray-400 line-clamp-2 mt-1 min-h-[2.5rem]">
					{repoInfo.description ?? bookmark.title}
				</p>

				<div className="mt-3 flex flex-wrap gap-2">
					{repoInfo.language && (
						<span className="text-[10px] bg-gray-800 text-gray-300 px-2 py-0.5 rounded border border-gray-700 font-medium">
							{repoInfo.language}
						</span>
					)}
					{repoInfo.license && repoInfo.license !== "No License" && (
						<span className="text-[10px] text-gray-500 px-2 py-0.5 rounded border border-gray-800">
							{repoInfo.license}
						</span>
					)}
				</div>

				<div className="mt-auto pt-3 border-t border-gray-800/50 flex items-center justify-between gap-2">
					<span className="text-[10px] text-gray-500 truncate font-mono">
						github.com
					</span>
					<span className="text-[10px] text-gray-600 truncate max-w-[100px]">
						{bookmark.fullPath}
					</span>
				</div>
			</div>
		</div>
	);
}
