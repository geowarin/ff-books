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

export async function getGithubRepoInfo(
	url: string,
): Promise<RepoInfo | undefined> {
	try {
		const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
		if (!match) {
			return undefined;
		}

		const owner = match[1];
		let repo = match[2];

		// Remove .git or trailing slash or deep paths
		repo = repo.split(/[#?/]/)[0].replace(/\.git$/, "");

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
