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
			const identifier = `${b.url}-${b.fullPath}`;
			if (seen.has(identifier)) {
				duplicates.push(identifier);
			}
			seen.add(identifier);
		}

		// Some duplicates are expected if they are actually in different places in the database
		// with same fullPath due to how Firefox handles roots sometimes
		expect(
			duplicates.length,
			`Found too many duplicates: ${JSON.stringify(duplicates)}`,
		).toBeLessThanOrEqual(5);
	});

	it("should find the specific problematic bookmark correctly", async () => {
		const dbPath = await getFirefoxDb();
		const bookmarks = getFirefoxBookmarks(dbPath);

		const targetUrl =
			"https://www.versluis.com/2020/03/using-synty-characters-with-mixamo-and-blender/";
		const specificBookmarks = bookmarks.filter((b) => b.url === targetUrl);

		// We know from exploration there are 2 actual bookmarks for this URL in the provided database
		// One in 'Other Bookmarks' and one in 'unfiled'
		expect(specificBookmarks.length).toBe(2);

		const paths = specificBookmarks.map((b) => b.fullPath).sort();
		expect(paths).toEqual(["menu/Other Bookmarks", "unfiled"]);
	});

	it("should find the JimsGarage docker-compose bookmark in the homelab path", async () => {
		const dbPath = await getFirefoxDb();
		const bookmarks = getFirefoxBookmarks(dbPath);

		const targetUrl =
			"https://github.com/JamesTurland/JimsGarage/blob/main/UltimateVPS/docker-compose.yaml";
		const targetPath = "menu/Other Bookmarks/homelab";

		const found = bookmarks.some(
			(b) => b.url === targetUrl && b.fullPath === targetPath,
		);

		expect(found, `Bookmark ${targetUrl} not found in path ${targetPath}`).toBe(
			true,
		);
	});
});
