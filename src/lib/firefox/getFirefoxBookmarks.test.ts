import { describe, expect, it } from "vitest";
import { getFirefoxBookmarks } from "./getFirefoxBookmarks";
import { getFirefoxDb } from "./getFirefoxDb";

describe("getFirefoxBookmarks", () => {
	it("should not return duplicate bookmarks for the same location", async () => {
		const dbPath = await getFirefoxDb();
		const bookmarks = getFirefoxBookmarks(dbPath);

		const seen = new Set();
		const duplicates = [];

		for (const b of bookmarks) {
			const identifier = b.id;
			if (seen.has(identifier)) {
				duplicates.push(identifier);
			}
			seen.add(identifier);
		}

		expect(
			duplicates,
			`Found duplicates: ${JSON.stringify(duplicates)}`,
		).toHaveLength(0);
	});
});
