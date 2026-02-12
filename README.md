# ✦ LearnIQ

**AI-powered learning paths from [Microsoft Learn](https://learn.microsoft.com/).**

LearnIQ helps you define your professional role, build a skills matrix, and receive personalized learning recommendations pulled directly from the Microsoft Learn catalog — always up to date with the latest content. Whether you're ramping up on Azure, diving into AI/ML, or exploring a new career path, LearnIQ curates the right modules for you.

## Why LearnIQ?

Most learning platforms show you the same static content. LearnIQ is different:

- 🎯 **Personalized** — Learning paths are generated based on *your* skills and role, not generic suggestions
- 🔥 **Always fresh** — Trending topics surface recently updated Microsoft Learn content so you're never learning outdated material
- 🤖 **AI-assistant ready** — A built-in MCP server lets AI assistants (GitHub Copilot, Claude, etc.) query your profile, skills, and generate learning paths on your behalf
- 🌙 **Dark mode** — Full light/dark theme support with a polished, modern UI
- 🔒 **Privacy-first** — All data stays local on your machine. No accounts, no tracking, no cloud storage

## Features

| Feature | Description |
|---------|-------------|
| **👤 Profile Setup** | Enter your name, job role, and preferences to personalize recommendations |
| **🎯 Skills Matrix** | Track skills with proficiency levels (beginner → expert) organized by category |
| **📚 Learning Paths** | Generate personalized module recommendations from Microsoft Learn based on your skills and role |
| **🔥 Trending Topics** | Discover what's hot — topic areas ranked by recently updated content on Microsoft Learn (last 30 days) |
| **🤝 Mentoring & Networking** | Toggle your availability as a mentor or signal you're open to networking |
| **🤖 MCP Server** | Expose all features as tools for AI assistants over stdio |

## How It Works

1. **Set up your profile** — Tell LearnIQ your name and role (e.g., "Cloud Engineer", "Data Analyst")
2. **Add your skills** — Build your skills matrix with proficiency levels and categories
3. **Generate a learning path** — LearnIQ queries the [Microsoft Learn Catalog API](https://learn.microsoft.com/en-us/training/support/catalog-api) and finds the most relevant modules for your skills and goals
4. **Explore trending topics** — See which topic areas on Microsoft Learn have been most actively updated in the last 30 days
5. **Connect with others** — Toggle mentoring/networking availability

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | [Next.js 16](https://nextjs.org/) (App Router) + React 19 + TypeScript |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) with dark mode support |
| **Data** | Local JSON file storage (no database required) |
| **API** | [Microsoft Learn Catalog API](https://learn.microsoft.com/en-us/training/support/catalog-api) (free, public, no auth) |
| **MCP Server** | [@modelcontextprotocol/sdk](https://github.com/modelcontextprotocol/typescript-sdk) over stdio |

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)

## Getting Started

```bash
# Clone the repository
git clone https://github.com/kylednoland/LearnIQ.git
cd LearnIQ

# Install dependencies
npm install

# Run the web app (development)
npm run dev

# Build for production
npm run build
npm start
```

The web app runs at [http://localhost:3000](http://localhost:3000).

## MCP Server

The MCP server exposes LearnIQ's features as tools over stdio, allowing AI assistants to interact with your profile, skills, and learning paths programmatically.

### Available Tools

| Tool | Description |
|------|-------------|
| `getProfile` | Get the current user profile |
| `updateProfile` | Update name, role, mentoring/networking prefs |
| `addSkill` | Add a skill to the skills matrix |
| `listSkills` | List all tracked skills |
| `generateLearningPath` | Get personalized Microsoft Learn modules based on your skills and role |
| `getTrendingTopics` | Get suggested topics from recently updated Microsoft Learn content |

### Run the MCP server

```bash
npm run mcp
```

### Configure with your AI assistant

Add to your MCP client configuration (e.g., `.github/copilot/mcp.json`):

```json
{
  "servers": {
    "learniq": {
      "command": "npx",
      "args": ["ts-node", "--project", "mcp-server/tsconfig.json", "mcp-server/index.ts"],
      "cwd": "/path/to/LearnIQ"
    }
  }
}
```

## Architecture

```
LearnIQ/
├── app/                    # Next.js App Router pages
│   ├── api/                # API routes (profile, skills, learn, trending)
│   ├── profile/            # Profile setup page
│   ├── skills/             # Skills matrix page
│   ├── learn/              # Learning path generation page
│   ├── trending/           # Trending topics page
│   └── network/            # Mentoring/networking page
├── components/             # Shared React components (Navbar, ThemeProvider)
├── lib/                    # Shared logic
│   ├── types.ts            # TypeScript interfaces
│   ├── store.ts            # JSON file storage (read/write profiles & skills)
│   └── catalog.ts          # Microsoft Learn Catalog API client (search + trending)
├── mcp-server/             # MCP server (stdio transport)
│   ├── index.ts            # Server entry point
│   ├── tools.ts            # Tool definitions with Zod schemas
│   └── handlers.ts         # Tool handler implementations
├── data/                   # Local JSON data storage (gitignored)
├── SECURITY.md             # Security policy & no-secrets checklist
└── README.md
```

## Data & Privacy

All user data (profiles, skills) is stored locally in `data/` as JSON files. This directory is gitignored — **no user data is ever committed to the repository**. There are no accounts, no cloud storage, and no telemetry. See [SECURITY.md](SECURITY.md) for the full no-secrets checklist.

## External API

This project uses the [Microsoft Learn Catalog API](https://learn.microsoft.com/en-us/training/support/catalog-api), which is:

- ✅ Free to use
- ✅ Publicly available
- ✅ Requires no authentication or API key
- ✅ Returns metadata about Microsoft Learn modules, learning paths, and certifications

## Contributing

Contributions are welcome! Please review [SECURITY.md](SECURITY.md) before submitting a PR to ensure no secrets, internal URLs, or real user data are included.

## License

[MIT](LICENSE)
