import type { SortOption, TypeOption } from "@/lib/bookmarks/filter.ts";

interface FilterControlsProps {
	sort: string;
	onSortChange: (sort: SortOption) => void;
	type: string;
	onTypeChange: (type: TypeOption) => void;
}

export function FilterControls({
	sort,
	onSortChange,
	type,
	onTypeChange,
}: FilterControlsProps) {
	return (
		<div className="flex flex-wrap gap-2">
			<select
				value={sort}
				onChange={(e) => onSortChange(e.target.value as SortOption)}
				className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
			>
				<option value="dateAdded">Recently Added</option>
				<option value="alphabetical">Alphabetical</option>
				<option value="stars">Most Stars</option>
				<option value="lastUpdated">Recently Updated (GitHub)</option>
			</select>

			<select
				value={type}
				onChange={(e) => onTypeChange(e.target.value as TypeOption)}
				className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
			>
				<option value="all">All Types</option>
				<option value="github">GitHub</option>
				<option value="website">Websites</option>
				<option value="broken">Broken</option>
				<option value="unscraped">Unscraped</option>
			</select>
		</div>
	);
}
