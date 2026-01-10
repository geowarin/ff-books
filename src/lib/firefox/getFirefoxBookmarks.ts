import Database from "better-sqlite3";

export interface FirefoxBookmark {
	url: string;
	title: string;
	fullPath: string;
}

export function getFirefoxBookmarks(dbPath: string): FirefoxBookmark[] {
	const db = new Database(dbPath, { readonly: true });

	const query = `
        WITH RECURSIVE bookmark_path AS (
            -- Start from the main root folders
            SELECT id, title, CAST(title AS TEXT) AS full_path
            FROM moz_bookmarks
--             WHERE guid IN ('toolbar_____', 'menu________', 'unfiled_____', 'mobile______')
            WHERE guid IN ('unfiled_____')
            
            UNION ALL
            
            -- Recursively join subfolders
            SELECT b.id, b.title, p.full_path || '/' || b.title
            FROM moz_bookmarks b
            JOIN bookmark_path p ON b.parent = p.id
            WHERE b.type = 2
        )
        SELECT DISTINCT
            p.url, 
            b.title,
            bp.full_path as "fullPath"
        FROM 
            moz_bookmarks b
        JOIN 
            moz_places p ON b.fk = p.id
        JOIN 
            bookmark_path bp ON b.parent = bp.id
        WHERE 
            p.url LIKE 'http%'
            AND b.type = 1;
    `;

	const bookmarks = db.prepare(query).all() as FirefoxBookmark[];

	db.close();

	return bookmarks;
}
