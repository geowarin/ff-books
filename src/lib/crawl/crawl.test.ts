import { describe, expect, it } from "vitest";
import { crawl } from "./crawl";

const missedCrawls = [
	{
		url: "https://allinonedownloadzz.site/download-ps3-games-full-collection-iso-games-list-a-z/",
		reason: "DNS / Site Down",
	},
	{
		url: "https://annas-archive.org/",
		reason: "DNS / Site Down",
	},
	{
		url: "https://dev.heavenlode.com/posts/debug-godot-assembly-unloading/#",
		reason: "DNS / Site Down",
	},
	{
		url: "https://feed.nobaraproject.org/en/flicker-issues-with-kde-wayland-at-frame-rates-100-fps",
		reason: "DNS / Site Down",
	},
	{
		url: "https://libreddit.spike.codes/r/retrogaming/comments/esudxu/what_are_your_favourite_multiplayer_34_players/",
		reason: "DNS / Site Down",
	},
	{
		url: "https://vimm.net/vault/40605",
		reason: "SSL/Certificate Issue",
	},
	{
		url: "https://blandmanstudios.medium.com/configuration-seamless-vfio-switching-2027583b4609",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://blendermarket.com/products/pbg-2",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://cgcookie.com/downloads/cubicity-asset-library",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://felipepepe.medium.com/what-makes-a-good-rpg-dungeon-505180c69d00",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://gameuidatabase.com/",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://gitlab.com/dbat/meta_multimesh3d",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://itch.io/blog/478317/life-as-a-creative-commons-indie-game-developer",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://jeiel.itch.io/sprytile",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://jewelrybyte.itch.io/godot-vertex-paint-tool",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://medium.com/@dreadlocksdude/vfx-series-shaders-lesson-1-power-of-curves-9be476ba6e93",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://noasey.itch.io/ultimate-2d-platformer-controller",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://pixabay.com/sound-effects/",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://qaqelol.itch.io/tweens",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://rhosgfx.itch.io/vector-icon-pack",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://stuyk.itch.io/gigabake",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://worldeater-dev.itch.io/bittersweet-birthday/devlog/210789/howto-drawing-a-metric-ton-of-bullets-in-godot",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://www.fnac.com/a3323810/Allen-Carr-La-Methode-simple-pour-en-finir-avec-la-cigarette#int=S:NonApplicable|NonApplicable|NonApplicable|3323810|NonApplicable|L1",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://www.nexusmods.com/fallout4/articles/3927",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://www.patreon.com/posts/22650450",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://www.udemy.com/course/how-to-make-a-retro-style-3d-fps-in-the-godot-game-engine/?couponCode=LETSLEARNNOWPP",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://www.zapsplat.com/",
		reason: "Bot Protection (403)",
	},
	{
		url: "https://ovanisound.com/77714915643/orders/1f12e7ba22a0f475350a38625ef98c88",
		reason: "Not Acceptable (406)",
	},
	{
		url: "https://www.gadgetgodot.com/u/socram/2d-projected-ground-shadow",
		reason: "Rate Limited (429)",
	},
	{
		url: "https://store.steampowered.com/wishlist/profiles/76561198254572049/#sort=order&discount_any=1",
		reason: "Rate Limited (429)",
	},
	{
		url: "https://quiver.dev/analytics/",
		reason: "Service Unavailable (503)",
	},
	{
		url: "https://r.nf/r/baldursgate/comments/plkft5/a_new_players_guide_to_installing_and_playing_mods/",
		reason: "Timeout",
	},
];

describe.todo("Crawl Failures Analysis", () => {
	it.concurrent.each(missedCrawls)(
		"should crawl $url successfully (Reason: $reason)",
		async (caseData) => {
			const data = await crawl(caseData.url);

			expect(
				data?.metascraperData,
				`Expected metascraperData for ${caseData.url} (${caseData.reason})`,
			).toBeDefined();

			// Also check repoInfo if it's a GitHub repo URL
			const isRepo =
				/github\.com\/[^/]+\/[^/]+/.test(caseData.url) &&
				!caseData.url.includes("gist.github.com") &&
				!caseData.url.includes("/notifications") &&
				!caseData.url.includes("/orgs/") &&
				!caseData.url.includes("/projects");

			if (isRepo) {
				expect(
					data?.repoInfo,
					`Expected repoInfo for ${caseData.url}`,
				).toBeDefined();
			}
		},
		20000,
	);
});
