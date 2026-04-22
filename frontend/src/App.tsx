import { useState, useCallback } from "react";
import { useQuery } from "@apollo/client";
import {
  GET_POPULAR_MOVIES,
  GET_TOP_RATED_MOVIES,
  GET_NOW_PLAYING_MOVIES,
  GET_UPCOMING_MOVIES,
  SEARCH_MOVIES,
} from "./queries/movieQueries";
import { SearchBar } from "./components/SearchBar";
import { MovieGrid } from "./components/MovieGrid";
import { MovieModal } from "./components/MovieModal";
import type { Movie, MoviePage, Category } from "./types";

interface QueryData {
  popularMovies?: MoviePage;
  topRatedMovies?: MoviePage;
  nowPlayingMovies?: MoviePage;
  upcomingMovies?: MoviePage;
  searchMovies?: MoviePage;
}

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "popular", label: "Popular" },
  { key: "topRated", label: "Top Rated" },
  { key: "nowPlaying", label: "Now Playing" },
  { key: "upcoming", label: "Upcoming" },
];

function categoryQuery(category: Category, searchQuery: string) {
  if (searchQuery) return SEARCH_MOVIES;
  switch (category) {
    case "topRated": return GET_TOP_RATED_MOVIES;
    case "nowPlaying": return GET_NOW_PLAYING_MOVIES;
    case "upcoming": return GET_UPCOMING_MOVIES;
    default: return GET_POPULAR_MOVIES;
  }
}

function extractPage(data: QueryData | undefined, category: Category, searchQuery: string): MoviePage | null {
  if (!data) return null;
  if (searchQuery) return data.searchMovies ?? null;
  switch (category) {
    case "topRated": return data.topRatedMovies ?? null;
    case "nowPlaying": return data.nowPlayingMovies ?? null;
    case "upcoming": return data.upcomingMovies ?? null;
    default: return data.popularMovies ?? null;
  }
}

export default function App() {
  const [category, setCategory] = useState<Category>("popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  const query = categoryQuery(category, searchQuery);
  const variables = searchQuery
    ? { query: searchQuery, page }
    : { page };

  const { data, loading, error } = useQuery<QueryData>(query, { variables });

  const moviePage = extractPage(data, category, searchQuery);

  const handleSearch = useCallback((q: string) => {
    setSearchQuery(q);
    setPage(1);
  }, []);

  const handleClear = useCallback(() => {
    setSearchQuery("");
    setPage(1);
  }, []);

  const handleCategoryChange = useCallback((cat: Category) => {
    setCategory(cat);
    setSearchQuery("");
    setPage(1);
  }, []);

  const handleMovieClick = useCallback((movie: Movie) => {
    setSelectedMovieId(movie.id);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#141414", color: "#fff" }}>
      {/* Header */}
      <header
        style={{
          background: "#000",
          padding: "0 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 60,
          position: "sticky",
          top: 0,
          zIndex: 50,
          boxShadow: "0 2px 8px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <span style={{ color: "#e50914", fontWeight: 900, fontSize: 22, letterSpacing: 1 }}>
            MOVIE CATALOG
          </span>
          <nav style={{ display: "flex", gap: 4 }}>
            {CATEGORIES.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => handleCategoryChange(key)}
                style={{
                  background: "none",
                  border: "none",
                  color: category === key && !searchQuery ? "#fff" : "#999",
                  fontWeight: category === key && !searchQuery ? 700 : 400,
                  fontSize: 14,
                  cursor: "pointer",
                  padding: "6px 12px",
                  borderRadius: 4,
                  borderBottom: category === key && !searchQuery ? "2px solid #e50914" : "2px solid transparent",
                  transition: "color 0.15s",
                }}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>

        <SearchBar onSearch={handleSearch} onClear={handleClear} />
      </header>

      {/* Main content */}
      <main style={{ padding: "28px 28px 48px" }}>
        {searchQuery && (
          <h2 style={{ marginBottom: 20, fontSize: 18, color: "#ccc" }}>
            Results for "{searchQuery}"
          </h2>
        )}

        {loading && (
          <div style={{ textAlign: "center", padding: 60, color: "#aaa" }}>
            <div style={{ fontSize: 18 }}>Running Conductor workflow…</div>
            <div style={{ fontSize: 13, marginTop: 8 }}>Fetching from TMDb via Netflix Conductor</div>
          </div>
        )}

        {error && (
          <div
            style={{
              textAlign: "center",
              padding: 60,
              color: "#e50914",
              background: "#1a0000",
              borderRadius: 8,
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 700 }}>GraphQL Error</div>
            <div style={{ fontSize: 14, marginTop: 8, color: "#ff6666" }}>{error.message}</div>
          </div>
        )}

        {moviePage && !loading && (
          <MovieGrid
            data={moviePage}
            onMovieClick={handleMovieClick}
            onPageChange={setPage}
          />
        )}
      </main>

      {/* Movie detail modal */}
      {selectedMovieId !== null && (
        <MovieModal
          movieId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </div>
  );
}
