import { Search } from "lucide-react";

interface SearchBarProps {
	value: string;
	onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
	return (
		<div className="relative w-full md:w-96">
			<Search
				className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
				size={20}
			/>
			<input
				type="text"
				placeholder="Search bookmarks..."
				value={value}
				onChange={(e) => onChange(e.target.value)}
				className="w-full bg-gray-900 border border-gray-800 rounded-lg py-2.5 pl-11 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
			/>
		</div>
	);
}
