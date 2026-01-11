import { Octokit } from "octokit";

if (!process.env.GITHUB_TOKEN) {
	console.warn(
		"WARNING: GITHUB_TOKEN is not defined. Using unauthenticated requests (lower rate limits).",
	);
}

const octokit = new Octokit({
	auth: process.env.GITHUB_TOKEN,
});

export interface RepoInfo {
	url: string;
	name: string;
	description: string | null;
	tags: string[];
	stars: number;
	lastUpdated: string | null;
	language: string | null;
	isArchived: boolean;
	license: string;
	homepage: string | null;
}

export function parseGithubRepoUrl(
	url: string,
): { owner: string; repo: string } | undefined {
	try {
		const parsedUrl = new URL(url);
		if (parsedUrl.hostname !== "github.com") {
			return undefined;
		}

		const pathSegments = parsedUrl.pathname.split("/").filter(Boolean);

		// A GitHub repo URL should have exactly 2 segments: owner and repo
		// Example: /ocornut/imgui
		if (pathSegments.length !== 2) {
			return undefined;
		}

		const [owner, repoWithExt] = pathSegments;

		// Reserved GitHub keywords that can appear as the first segment of a 2-segment path
		// but do not represent a user/org repository root.
		const reservedPaths = new Set([
			"orgs",
			"topics",
			"trending",
			"explore",
			"marketplace",
			"settings",
			"notifications",
			"search",
			"login",
			"join",
			"collections",
			"events",
			"sponsors",
			"customer-stories",
			"team",
			"enterprise",
			"pricing",
			"readme",
		]);

		if (reservedPaths.has(owner)) {
			return undefined;
		}

		const repo = repoWithExt.replace(/\.git$/, "");

		return { owner, repo };
	} catch {
		return undefined;
	}
}

export async function getGithubRepoInfo(
	url: string,
): Promise<RepoInfo | undefined> {
	try {
		const parsed = parseGithubRepoUrl(url);
		if (!parsed) {
			return undefined;
		}

		const { owner, repo } = parsed;

		const { data } = await octokit.rest.repos.get({
			owner,
			repo,
		});

		return {
			url,
			name: data.name,
			description: data.description,
			tags: data.topics ?? [],
			stars: data.stargazers_count,
			lastUpdated: data.pushed_at,
			language: data.language,
			isArchived: data.archived,
			license: data.license?.spdx_id ?? "No License",
			homepage: data.homepage,
		};
	} catch (error) {
		console.error(
			`Error fetching ${url}:`,
			error instanceof Error ? error.message : error,
		);
		return undefined;
	}
}
