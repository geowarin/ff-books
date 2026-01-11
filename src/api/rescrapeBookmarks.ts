import { createServerFn } from "@tanstack/react-start";
import { forceEnrichBookmarks } from "@/lib/cache/enrich.ts";
import { getFirefoxBookmarks } from "@/lib/firefox/getFirefoxBookmarks.ts";
import { getFirefoxDb } from "@/lib/firefox/getFirefoxDb.ts";

export const rescrapeBookmarks = createServerFn({ method: "POST" })
	.inputValidator((urls: string[]) => urls)
	.handler(async ({ data: urls }) => {
		try {
			const dbPath = await getFirefoxDb();
			const bookmarks = getFirefoxBookmarks(dbPath);
			const toRescrape = bookmarks.filter((b) => urls.includes(b.url));

			if (toRescrape.length > 0) {
				await forceEnrichBookmarks(toRescrape);
			}
		} catch (e) {
			console.error("Failed to rescrape bookmarks", e);
			throw e;
		}
	});
