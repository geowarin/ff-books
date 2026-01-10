import { AlertTriangle, ExternalLink, Star, Terminal } from "lucide-react";
import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";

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
		<a
			href={bookmark.url}
			target="_blank"
			rel="noopener noreferrer"
			className="group p-4 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800/80 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between h-full shadow-lg hover:shadow-purple-500/10"
		>
			<div>
				<div className="flex items-start justify-between mb-3">
					<div className="flex items-center gap-3">
						<div className="p-2 bg-purple-500/10 rounded-lg group-hover:bg-purple-500/20 transition-colors">
							<Terminal size={20} className="text-purple-400" />
						</div>
						{isStale && (
							<div
								className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-2 py-1 rounded text-[10px] font-bold border border-amber-500/20"
								title="Not updated in over a year"
							>
								<AlertTriangle size={12} />
								STALE
							</div>
						)}
					</div>
					<div className="flex items-center gap-2">
						<span className="text-[10px] font-bold bg-purple-900/30 text-purple-400 px-2 py-0.5 rounded-full border border-purple-800/50 flex items-center gap-1">
							<Star size={10} fill="currentColor" />
							{repoInfo.stars.toLocaleString()}
						</span>
						<ExternalLink
							size={16}
							className="text-slate-600 group-hover:text-slate-400 transition-colors"
						/>
					</div>
				</div>

				{metascraperData?.image && (
					<div className="mb-3 rounded-lg overflow-hidden border border-slate-800">
						<img
							src={metascraperData.image}
							alt={repoInfo.name}
							className="w-full h-32 object-cover"
						/>
					</div>
				)}

				<h3 className="font-bold text-slate-100 mb-1 line-clamp-1 group-hover:text-purple-300">
					{repoInfo.name}
				</h3>
				<p className="text-xs text-slate-400 line-clamp-2 mt-1 min-h-[2.5rem]">
					{repoInfo.description || bookmark.title}
				</p>

				<div className="mt-3 flex flex-wrap gap-2">
					{repoInfo.language && (
						<span className="text-[10px] bg-slate-800 text-purple-300 px-2 py-0.5 rounded border border-slate-700 font-medium">
							{repoInfo.language}
						</span>
					)}
					{repoInfo.license && repoInfo.license !== "No License" && (
						<span className="text-[10px] bg-slate-800/50 text-slate-400 px-2 py-0.5 rounded border border-slate-700/50">
							{repoInfo.license}
						</span>
					)}
				</div>
			</div>

			<div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between gap-2">
				<span className="text-[10px] text-slate-500 truncate font-mono">
					github.com
				</span>
				<span className="text-[10px] text-slate-600 truncate max-w-[100px]">
					{bookmark.fullPath}
				</span>
			</div>
		</a>
	);
}
