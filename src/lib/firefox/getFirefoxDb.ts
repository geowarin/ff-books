import { constants } from "node:fs";
import { access, copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { getFirefoxProfilePath } from "@/lib/firefox/getFirefoxProfilePath.ts";

export async function getFirefoxDb() {
	const firefoxProfilePath = getFirefoxProfilePath();
	if (!firefoxProfilePath) {
		throw new Error("No Firefox profile found.");
	}

	const tmpDir = "./.tmp";
	await mkdir(tmpDir, { recursive: true });

	const filesToCopy = [
		"places.sqlite",
		"places.sqlite-shm",
		"places.sqlite-wal",
	];

	for (const file of filesToCopy) {
		const src = join(firefoxProfilePath, file);
		const dest = join(tmpDir, file);

		try {
			// Check if file exists before copying (especially for -wal and -shm)
			await access(src, constants.F_OK);
			await copyFile(src, dest);
		} catch (err) {
			// If the main DB is missing, that's a real error.
			// If -wal or -shm are missing, it's usually fine.
			if (file === "places.sqlite") throw err;
		}
	}

	return join(tmpDir, "places.sqlite");
}
