import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getFirefoxBookmarks } from "@/lib/firefox/getFirefoxBookmarks.ts";

const getBookmarks = createServerFn({ method: "GET" }).handler(async () => {
	return getFirefoxBookmarks("./.tmp/places.sqlite");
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
