import {
	getGithubRepoInfo,
	type RepoInfo,
} from "@/lib/crawl/getGithubRepoInfo.ts";
import { type MetascraperData, metascrape } from "@/lib/crawl/metascrape.ts";

export interface CrawlData {
	repoInfo?: RepoInfo;
	metascraperData?: MetascraperData;
}

export async function crawl(url: string): Promise<CrawlData | undefined> {
	const [repoInfo, metascraperData] = await Promise.all([
		getGithubRepoInfo(url),
		metascrape(url),
	]);

	return {
		repoInfo,
		metascraperData,
	};
}
