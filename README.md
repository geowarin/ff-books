# Firefox Bookmarks Manager (FF-BOOKS)

Web interface to explore and manage your Firefox bookmarks.

## Getting Started

### Prerequisites

- [pnpm](https://pnpm.io/)
- Firefox installed (to read bookmarks)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
pnpm build
```

## 🛠️ Tech Stack

- **Frontend**: [TanStack Start](https://tanstack.com/start) / [React](https://reactjs.org/)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Database**: [Better SQLite3](https://github.com/WiseLibs/better-sqlite3) (for reading Firefox DB)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Enrichment**: GitHub API via `octokit` and `metascraper` for general sites.

## 📄 License

MIT
