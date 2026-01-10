import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getFirefoxBookmarks } from "@/lib/firefox/getFirefoxBookmarks.ts";
import { getFirefoxDb } from "@/lib/firefox/getFirefoxDb.ts";

const getBookmarks = createServerFn({ method: "GET" }).handler(async () => {
	try {
		const dbPath = await getFirefoxDb();
		return getFirefoxBookmarks(dbPath);
	} catch (e) {
		console.error(e);
		throw e;
	}
});

export const Route = createFileRoute("/")({
	component: App,
	loader: async () => await getBookmarks(),
});

function App() {
	const bookmarks = Route.useLoaderData();

	return (
		<ul>
			{bookmarks.map((bookmark) => (
				<li key={bookmark.fullPath}>{bookmark.title}</li>
			))}
		</ul>
	);
}
