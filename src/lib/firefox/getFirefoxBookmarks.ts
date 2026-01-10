import Database from "better-sqlite3";

export interface FirefoxBookmark {
	id: number;
	url: string;
	title: string;
	fullPath: string;
	dateAdded: number;
}

export function getFirefoxBookmarks(dbPath: string): FirefoxBookmark[] {
	const db = new Database(dbPath, { readonly: true });

	const query = `
        WITH RECURSIVE bookmark_path AS (
            -- Start ONLY from the main root folders to avoid path duplication
            SELECT id, title, CAST(title AS TEXT) AS full_path
            FROM moz_bookmarks
            WHERE guid IN ('toolbar_____', 'menu________', 'unfiled_____', 'mobile______')
            
            UNION ALL
            
            -- Recursively join subfolders
            SELECT b.id, b.title, p.full_path || '/' || b.title
            FROM moz_bookmarks b
            JOIN bookmark_path p ON b.parent = p.id
            WHERE b.type = 2 -- type 2 is a folder
        )
        SELECT DISTINCT
            b.id,
            p.url, 
            b.title,
            bp.full_path as "fullPath",
            b.dateAdded as "dateAdded"
        FROM 
            moz_bookmarks b
        JOIN 
            moz_places p ON b.fk = p.id
        JOIN 
            bookmark_path bp ON b.parent = bp.id
        WHERE 
            p.url LIKE 'http%'
            AND b.type = 1; -- type 1 is a bookmark
    `;

	const bookmarks = db.prepare(query).all() as FirefoxBookmark[];

	db.close();

	return bookmarks;
}
