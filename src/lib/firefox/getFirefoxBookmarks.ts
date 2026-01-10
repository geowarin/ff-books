import Database from "better-sqlite3";

export interface FirefoxBookmark {
	url: string;
	title: string;
	fullPath: string;
	topFolder: string;
}

export function getFirefoxBookmarks(dbPath: string): FirefoxBookmark[] {
	const db = new Database(dbPath, { readonly: true });

	const query = `
        WITH RECURSIVE bookmark_path AS (
            -- Start from subfolders of 'Other bookmarks' (unfiled or custom 'Other Bookmarks' folder)
            SELECT id, title, CAST(title AS TEXT) AS full_path, id as top_parent_id
            FROM moz_bookmarks
            WHERE parent IN (SELECT id FROM moz_bookmarks WHERE guid = 'unfiled_____' OR title = 'Other Bookmarks')
            AND type = 2
            
            UNION ALL
            
            -- Recursively join subfolders
            SELECT b.id, b.title, p.full_path || '/' || b.title, p.top_parent_id
            FROM moz_bookmarks b
            JOIN bookmark_path p ON b.parent = p.id
            WHERE b.type = 2
        )
        SELECT 
            p.url, 
            b.title,
            bp.full_path as "fullPath",
						(SELECT title FROM moz_bookmarks WHERE id = bp.top_parent_id) as "topFolder"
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
