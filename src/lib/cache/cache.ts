import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { CrawlData } from "../crawl/crawl.ts";

const CACHE_DIR = "./.tmp";
const CACHE_PATH = join(CACHE_DIR, "metadata-cache.json");

export type CacheEntry = CrawlData & { lastCrawled: string };
export type CacheSchema = Record<string, CacheEntry>;

let memoryCache: CacheSchema | null = null;

export function getCache(): CacheSchema {
	if (memoryCache) return memoryCache;

	if (!existsSync(CACHE_DIR)) {
		mkdirSync(CACHE_DIR, { recursive: true });
	}
	if (!existsSync(CACHE_PATH)) {
		memoryCache = {};
		return memoryCache;
	}
	try {
		memoryCache = JSON.parse(readFileSync(CACHE_PATH, "utf-8"));
		return memoryCache || {};
	} catch (e) {
		console.error("Failed to parse cache, returning empty object", e);
		memoryCache = {};
		return memoryCache;
	}
}

export function updateCache(url: string, data: CrawlData) {
	const cache = getCache();
	cache[url] = {
		...data,
		lastCrawled: new Date().toISOString(),
	};
	writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2));
}
