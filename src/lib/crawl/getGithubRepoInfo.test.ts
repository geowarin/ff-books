import { describe, expect, it } from "vitest";
import { parseGithubRepoUrl } from "./getGithubRepoInfo";

describe("parseGithubRepoUrl", () => {
	it("should return owner and repo for a valid GitHub repo URL", () => {
		const result = parseGithubRepoUrl("https://github.com/ocornut/imgui");
		expect(result).toEqual({ owner: "ocornut", repo: "imgui" });
	});

	it("should return owner and repo for a valid GitHub repo URL with trailing slash", () => {
		const result = parseGithubRepoUrl("https://github.com/ocornut/imgui/");
		expect(result).toEqual({ owner: "ocornut", repo: "imgui" });
	});

	it("should handle .git suffix", () => {
		const result = parseGithubRepoUrl("https://github.com/ocornut/imgui.git");
		expect(result).toEqual({ owner: "ocornut", repo: "imgui" });
	});

	it("should return undefined for a GitHub issue URL", () => {
		const result = parseGithubRepoUrl(
			"https://github.com/ocornut/imgui/issues/1658",
		);
		expect(result).toBeUndefined();
	});

	it("should return undefined for a GitHub gist URL", () => {
		const result = parseGithubRepoUrl(
			"https://gist.github.com/clayjohn/80d9b1e52e1b9a23445504e85a8d7890",
		);
		expect(result).toBeUndefined();
	});

	it("should return undefined for a GitHub projects URL", () => {
		const result = parseGithubRepoUrl(
			"https://github.com/orgs/godotengine/projects",
		);
		expect(result).toBeUndefined();
	});

	it("should return undefined for a GitHub pull request URL", () => {
		const result = parseGithubRepoUrl(
			"https://github.com/godotengine/godot/pull/63312",
		);
		expect(result).toBeUndefined();
	});

	it("should return undefined for a GitHub topics URL", () => {
		const result = parseGithubRepoUrl("https://github.com/topics/javascript");
		expect(result).toBeUndefined();
	});

	it("should return undefined for a GitHub trending URL", () => {
		const result = parseGithubRepoUrl("https://github.com/trending/typescript");
		expect(result).toBeUndefined();
	});

	it("should return undefined for a GitHub marketplace URL", () => {
		const result = parseGithubRepoUrl(
			"https://github.com/marketplace/actions/setup-node",
		);
		expect(result).toBeUndefined();
	});

	it("should return undefined for a GitHub explore URL", () => {
		const result = parseGithubRepoUrl("https://github.com/explore/email");
		expect(result).toBeUndefined();
	});

	it("should return undefined for non-github URLs", () => {
		const result = parseGithubRepoUrl("https://google.com/owner/repo");
		expect(result).toBeUndefined();
	});

	it("should return undefined for invalid URLs", () => {
		const result = parseGithubRepoUrl("not-a-url");
		expect(result).toBeUndefined();
	});
});
