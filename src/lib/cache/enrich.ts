import { crawl } from "../crawl/crawl.ts";
import type { FirefoxBookmark } from "../firefox/getFirefoxBookmarks.ts";
import { getCache, updateCache } from "./cache.ts";

let isEnriching = false;

export async function enrichBookmarks(
	bookmarks: FirefoxBookmark[],
	limit = Infinity,
) {
	if (isEnriching) return;
	isEnriching = true;

	try {
		const cache = getCache();
		// Filter for items not in cache
		const uncrawled = bookmarks.filter((b) => !cache[b.url]);

		// Apply the limit
		const toCrawl = uncrawled.slice(0, limit);

		if (toCrawl.length === 0) {
			isEnriching = false;
			return;
		}

		// Run background enrichment
		(async () => {
			try {
				for (const bookmark of toCrawl) {
					try {
						const data = await crawl(bookmark.url);
						if (data) {
							updateCache(bookmark.url, data);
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
		})();
	} catch (e) {
		isEnriching = false;
		throw e;
	}
}
