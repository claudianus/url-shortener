# Ziplink

A tiny, fast URL shortener built with Nuxt, Bun, and Elysia.

Ziplink is a clean monorepo example for shipping a modern full-stack app with a minimal surface area: one Nuxt frontend, one Elysia API, and a Bun workspace tying everything together.

## Features

- Minimal Nuxt 4 frontend
- Fast Bun + Elysia API
- Short-link creation
- Redirect handling
- Link stats endpoint
- Runtime URL validation
- Simple in-memory storage
- TypeScript everywhere
- Clean monorepo layout

## Tech stack

| Layer | Tool |
| --- | --- |
| Runtime | Bun |
| API | Elysia |
| Web | Nuxt |
| UI | Vue |
| Language | TypeScript |
| Package management | Bun workspaces |

## Repository structure

```txt
.
├── apps
│   ├── api
│   │   └── src
│   │       └── index.ts
│   └── web
│       └── app
│           ├── app.vue
│           └── assets
│               └── main.css
├── package.json
├── tsconfig.json
└── README.md
```

## Getting started

### Prerequisites

Install Bun:

```bash
curl -fsSL https://bun.sh/install | bash
```

### Install dependencies

```bash
bun install
```

### Start the API

```bash
bun run dev:api
```

The API runs at `http://localhost:3001`.

### Start the web app

In a second terminal:

```bash
bun run dev:web
```

The web app runs at `http://localhost:3000`.

## Usage

Open `http://localhost:3000`, paste a URL, and create a short link.

Example API request:

```bash
curl -X POST http://localhost:3001/api/links \
  -H 'Content-Type: application/json' \
  -d '{"url":"https://example.com"}'
```

Example response:

```json
{
  "code": "aB3xYz",
  "url": "https://example.com/",
  "shortUrl": "http://localhost:3001/aB3xYz",
  "visits": 0,
  "createdAt": "2026-05-03T00:00:00.000Z"
}
```

## API reference

### `GET /health`

Returns API health.

```json
{ "ok": true }
```

### `POST /api/links`

Creates a short link.

Request body:

```json
{
  "url": "https://example.com"
}
```

Only `http` and `https` URLs are accepted.

### `GET /api/links/:code`

Returns metadata for a short link.

```json
{
  "code": "aB3xYz",
  "url": "https://example.com/",
  "shortUrl": "http://localhost:3001/aB3xYz",
  "visits": 12,
  "createdAt": "2026-05-03T00:00:00.000Z"
}
```

### `GET /:code`

Redirects to the original URL and increments the visit count.

## Configuration

### API

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3001` | API server port |
| `PUBLIC_URL` | `http://localhost:3001` | Base URL used when returning short links |

### Web

| Variable | Default | Description |
| --- | --- | --- |
| `NUXT_PUBLIC_API_BASE` | `http://localhost:3001` | API URL used by the Nuxt app |

## Scripts

From the repository root:

| Command | Description |
| --- | --- |
| `bun run dev` | Start all apps in development mode |
| `bun run dev:api` | Start the Elysia API |
| `bun run dev:web` | Start the Nuxt app |
| `bun run typecheck` | Type-check all workspaces |
| `bun run build` | Build all workspaces |

## Production notes

This project intentionally uses in-memory storage to stay small and easy to understand. Links are lost when the API restarts.

For production, add:

- Persistent storage such as SQLite, Postgres, Redis, or Turso
- Rate limiting
- Custom slugs
- Authentication for link management
- Abuse prevention
- Analytics retention
- Deployment-specific environment variables

## Why this exists

Most URL shortener examples are either too small to be useful or too large to learn from quickly. Ziplink aims for the middle: complete enough to run, small enough to read in one sitting.

## License

MIT
