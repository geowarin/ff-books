import type { CacheEntry } from "@/lib/cache/cache.ts";
import type { FirefoxBookmark } from "@/lib/firefox/getFirefoxBookmarks.ts";
import { BrokenBookmark } from "./BrokenBookmark.tsx";
import { GithubBookmark } from "./GithubBookmark.tsx";
import { ScrapedBookmark } from "./ScrapedBookmark.tsx";
import { UnscrapedBookmark } from "./UnscrapedBookmark.tsx";

interface BookmarkItemProps {
	bookmark: FirefoxBookmark & { metadata: CacheEntry | null };
}

export function BookmarkItem({ bookmark }: BookmarkItemProps) {
	if (bookmark.metadata?.repoInfo) {
		return <GithubBookmark bookmark={bookmark} />;
	}

	if (bookmark.metadata?.metascraperData) {
		return <ScrapedBookmark bookmark={bookmark} />;
	}

	if (bookmark.metadata) {
		return <BrokenBookmark bookmark={bookmark} />;
	}

	return <UnscrapedBookmark bookmark={bookmark} />;
}
