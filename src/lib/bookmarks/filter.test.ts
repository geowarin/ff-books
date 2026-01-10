import { describe, expect, it } from "vitest";
import type { BookmarkWithMetadata } from "./filter";
import { filterAndSortBookmarks } from "./filter";

describe("filterAndSortBookmarks", () => {
	const mockBookmarks: BookmarkWithMetadata[] = [
		{
			title: "GitHub Repo",
			url: "https://github.com/user/repo",
			dateAdded: 100,
			fullPath: "folder/GitHub Repo",
			metadata: {
				lastCrawled: "2024-01-01",
				repoInfo: {
					url: "https://github.com/user/repo",
					name: "repo",
					description: "A cool repo",
					stars: 10,
					language: "TypeScript",
					tags: ["cool"],
					lastUpdated: "2024-01-01",
					license: "MIT",
					isArchived: false,
					homepage: null,
				},
			},
		},
		{
			title: "Website",
			url: "https://example.com",
			dateAdded: 200,
			fullPath: "folder/Website",
			metadata: {
				lastCrawled: "2024-01-01",
				metascraperData: {
					title: "Example",
					description: "Example site",
					image: undefined,
					logo: undefined,
					author: undefined,
					date: undefined,
					publisher: undefined,
					url: "https://example.com",
					lang: "en",
				},
			},
		},
	];

	it("filters by search query", () => {
		const result = filterAndSortBookmarks(mockBookmarks, {
			searchQuery: "cool",
			sort: "dateAdded",
			type: "all",
			language: "",
		});
		expect(result).toHaveLength(1);
		expect(result[0].title).toBe("GitHub Repo");
	});

	it("filters by type", () => {
		const result = filterAndSortBookmarks(mockBookmarks, {
			searchQuery: "",
			sort: "dateAdded",
			type: "github",
			language: "",
		});
		expect(result).toHaveLength(1);
		expect(result[0].title).toBe("GitHub Repo");
	});

	it("sorts by dateAdded", () => {
		const result = filterAndSortBookmarks(mockBookmarks, {
			searchQuery: "",
			sort: "dateAdded",
			type: "all",
			language: "",
		});
		expect(result[0].url).toBe("https://example.com");
		expect(result[1].url).toBe("https://github.com/user/repo");
	});
});
