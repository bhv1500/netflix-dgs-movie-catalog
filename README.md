# Movie Catalog — Netflix Conductor + Apollo GraphQL

## Architecture

```
React (Apollo Client)
       │  GraphQL over HTTP
       ▼
Node.js / TypeScript (Apollo Server)
       │  REST — start workflow / poll status
       ▼
Netflix Conductor  (Docker)
       │  HTTP system task
       ▼
TMDb REST API
```

Netflix Conductor orchestrates every data-fetch as a named workflow.
Each workflow uses Conductor's built-in **HTTP system task** — no custom
worker process is required.  The Node.js backend registers the workflows
on startup, then triggers them for each GraphQL resolver call and polls
until completion.

---

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | 18 + |
| Docker + Docker Compose | any recent |
| TMDb API key | free at https://www.themoviedb.org/settings/api |

---

## Quick Start

### 1 — Start Netflix Conductor

```bash
docker compose up -d
```

Wait ~60 s for Conductor + Elasticsearch to become healthy.
Conductor UI → http://localhost:5000

### 2 — Backend

```bash
cd backend
cp .env.example .env
# edit .env — add your TMDB_API_KEY
npm install
npm run dev
```

GraphQL endpoint → http://localhost:4000/graphql
Apollo Sandbox   → open the URL above in a browser

### 3 — Frontend

```bash
cd frontend
npm install
npm run dev
```

App → http://localhost:5173

---

## GraphQL Queries

```graphql
# Popular movies (paginated)
query {
  popularMovies(page: 1) {
    results { id title voteAverage posterPath releaseDate }
    totalResults totalPages page
  }
}

# Search
query {
  searchMovies(query: "Inception") {
    results { id title releaseDate voteAverage }
  }
}

# Movie detail (triggers GET_MOVIE_DETAIL workflow)
query {
  movie(id: 27205) {
    title overview genres { name } voteAverage backdropPath
  }
}
```

---

## How Conductor Workflows Work

Each GraphQL resolver triggers one of these Conductor workflows:

| Workflow                | TMDb Endpoint          |
|-------------------------|------------------------|
| GET_POPULAR_MOVIES      | /movie/popular         |
| GET_TOP_RATED_MOVIES    | /movie/top_rated       |
| GET_NOW_PLAYING_MOVIES  | /movie/now_playing     |
| GET_UPCOMING_MOVIES     | /movie/upcoming        |
| SEARCH_MOVIES           | /search/movie          |
| GET_MOVIE_DETAIL        | /movie/{id}            |
| GET_GENRES              | /genre/movie/list      |

View running and completed workflow executions in the Conductor UI at
http://localhost:5000.

---

## Project Structure

```
├── docker-compose.yml          # Conductor + Redis + Elasticsearch
├── backend/
│   ├── src/
│   │   ├── index.ts            # Apollo Server entry point
│   │   ├── config.ts           # Env / config
│   │   ├── types.ts            # Shared TypeScript types
│   │   ├── schema/
│   │   │   ├── typeDefs.ts     # GraphQL SDL
│   │   │   └── resolvers.ts    # Query resolvers
│   │   └── conductor/
│   │       ├── client.ts       # Conductor REST API wrapper
│   │       ├── workflows.ts    # Workflow definitions
│   │       ├── setup.ts        # Registers workflows on startup
│   │       └── movieService.ts # Trigger workflows, map TMDb -> GQL types
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   ├── apolloClient.ts
    │   ├── types.ts
    │   ├── queries/movieQueries.ts
    │   └── components/
    │       ├── MovieCard.tsx
    │       ├── MovieGrid.tsx
    │       ├── MovieModal.tsx
    │       └── SearchBar.tsx
    ├── index.html
    ├── vite.config.ts
    └── package.json
```
