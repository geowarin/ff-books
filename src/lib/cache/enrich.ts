import { crawl } from "../crawl/crawl.ts";
import type { FirefoxBookmark } from "../firefox/getFirefoxBookmarks.ts";
import { getCache, updateCache } from "./cache.ts";

let isEnriching = false;

/**
 * Fire-and-forget background enrichment.
 * Used for routine updates where the user doesn't need to wait.
 */
export function enrichBookmarksInBackground(
	bookmarks: FirefoxBookmark[],
	limit = Infinity,
) {
	if (isEnriching) {
		return;
	}

	const cache = getCache();
	const toCrawl = bookmarks.filter((b) => !cache[b.url]).slice(0, limit);

	if (toCrawl.length === 0) return;

	isEnriching = true;
	runEnrichmentTask(toCrawl);
}

/**
 * Awaited enrichment.
 * Used for explicit user actions (like "Rescrape") where feedback/completion is required.
 */
export async function forceEnrichBookmarks(bookmarks: FirefoxBookmark[]) {
	if (isEnriching) {
		return;
	}

	isEnriching = true;
	await runEnrichmentTask(bookmarks);
}

async function runEnrichmentTask(toCrawl: FirefoxBookmark[]) {
	try {
		for (const bookmark of toCrawl) {
			try {
				const data = await crawl(bookmark.url);
				if (data) {
					updateCache(bookmark.url, data);
				} else {
					// If crawl returns undefined (e.g. error), we still want to mark it as crawled
					// to avoid retrying indefinitely and to show a "broken" state if metadata is missing.
					updateCache(bookmark.url, {
						repoInfo: undefined,
						metascraperData: undefined,
					});
				}
				// Polite delay
				await new Promise((r) => setTimeout(r, 1000));
			} catch (e) {
				console.error(`Failed to crawl ${bookmark.url}`, e);
			}
		}
	} finally {
		isEnriching = false;
	}
}
