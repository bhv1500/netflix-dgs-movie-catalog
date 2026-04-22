import type { Movie, MoviePage } from "../types";
import { MovieCard } from "./MovieCard";

interface Props {
  data: MoviePage;
  onMovieClick: (movie: Movie) => void;
  onPageChange: (page: number) => void;
}

export function MovieGrid({ data, onMovieClick, onPageChange }: Props) {
  const { results, page, totalPages, totalResults } = data;

  return (
    <div>
      <p style={{ color: "#aaa", fontSize: 13, marginBottom: 16 }}>
        {totalResults.toLocaleString()} results — page {page} of {totalPages}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 14,
        }}
      >
        {results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 28 }}>
        <button
          style={btnStyle}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          ← Prev
        </button>
        <span style={{ lineHeight: "34px", color: "#aaa", fontSize: 14 }}>
          {page} / {totalPages}
        </span>
        <button
          style={btnStyle}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  padding: "6px 18px",
  background: "#e50914",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
  fontSize: 14,
  fontWeight: 600,
  opacity: 1,
};
