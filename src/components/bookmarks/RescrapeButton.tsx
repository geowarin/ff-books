import { useRouter } from "@tanstack/react-router";
import { RefreshCw } from "lucide-react";
import { type ReactNode, useState } from "react";
import { rescrapeBookmarks } from "@/api/rescrapeBookmarks.ts";

interface RescrapeButtonProps {
	urls: string[];
	className?: string;
	children?: ReactNode;
}

export function RescrapeButton({
	urls,
	className,
	children,
}: RescrapeButtonProps) {
	const [isRescraping, setIsRescraping] = useState(false);
	const router = useRouter();

	const defaultClassName =
		"p-1.5 text-gray-600 hover:text-gray-400 hover:bg-gray-800 rounded transition-colors disabled:opacity-50";

	return (
		<button
			type="button"
			onClick={async (e) => {
				e.preventDefault();
				e.stopPropagation();
				setIsRescraping(true);
				try {
					await rescrapeBookmarks({ data: urls });
					router.invalidate();
				} finally {
					setIsRescraping(false);
				}
			}}
			disabled={isRescraping}
			className={className ?? defaultClassName}
			title="Rescrape"
		>
			<RefreshCw
				size={children ? 12 : 14}
				className={isRescraping ? "animate-spin" : ""}
			/>
			{children}
		</button>
	);
}
