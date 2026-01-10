import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export function getFirefoxProfilePath(): string | undefined {
	const firefoxPath = join(homedir(), ".mozilla", "firefox");

	if (!existsSync(firefoxPath)) {
		console.error(`Firefox profile directory not found at: ${firefoxPath}`);
		return undefined;
	}

	// Find profiles - handling different ways they might be listed
	let profiles: string[] = [];
	try {
		profiles = readdirSync(firefoxPath).filter((p) => p !== "");
	} catch (e) {
		console.error("Error listing profiles:", e);
		return undefined;
	}

	if (profiles.length === 0) {
		console.error("No Firefox profiles found.");
		return undefined;
	}

	// Use the first profile that has places.sqlite
	let selectedProfile = "";
	for (const profile of profiles) {
		const fullPath = join(firefoxPath, profile, "places.sqlite");
		if (existsSync(fullPath)) {
			selectedProfile = profile;
			break;
		}
	}

	if (!selectedProfile) {
		// Try looking into the directory itself if it's already a profile (macOS/Windows sometimes have Profiles subfolder)
		if (existsSync(join(firefoxPath, "places.sqlite"))) {
			selectedProfile = ".";
		} else {
			console.error("No profile with places.sqlite found.");
			return undefined;
		}
	}

	console.log(`Using profile: ${selectedProfile}`);
	return join(firefoxPath, selectedProfile);
}
