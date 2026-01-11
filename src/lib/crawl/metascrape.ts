import { Impit } from "impit";
import metascraper from "metascraper";
import metascraperAuthor from "metascraper-author";
import metascraperDescription from "metascraper-description";
import metascraperImage from "metascraper-image";
import metascraperLogo from "metascraper-logo";
import metascraperPublisher from "metascraper-publisher";
import metascraperTitle from "metascraper-title";
import metascraperUrl from "metascraper-url";

const scraper = metascraper([
	metascraperAuthor(),
	metascraperDescription(),
	metascraperImage(),
	metascraperLogo(),
	metascraperPublisher(),
	metascraperTitle(),
	metascraperUrl(),
]);

export type MetascraperData = metascraper.Metadata;

export async function metascrape(
	url: string,
): Promise<MetascraperData | undefined> {
	try {
		const impit = new Impit({
			browser: "firefox",
		});
		const response = await impit.fetch(url);
		if (!response.ok) {
			console.error(`Failed to fetch ${url}: ${response.statusText}`);
			return undefined;
		}
		const html = await response.text();
		return await scraper({ html, url });
	} catch (error) {
		console.error(`Error crawling ${url}:`, error);
		return undefined;
	}
}
