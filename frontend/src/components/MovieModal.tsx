import { useQuery } from "@apollo/client";
import { GET_MOVIE_DETAIL } from "../queries/movieQueries";
import type { Movie } from "../types";

interface DetailData {
  movie: Movie;
}

interface Props {
  movieId: number;
  onClose: () => void;
}

export function MovieModal({ movieId, onClose }: Props) {
  const { data, loading, error } = useQuery<DetailData>(GET_MOVIE_DETAIL, {
    variables: { id: movieId },
  });

  const movie = data?.movie;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.85)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#1c1c1c",
          borderRadius: 10,
          maxWidth: 700,
          width: "100%",
          overflow: "hidden",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 12,
            right: 14,
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 22,
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          ✕
        </button>

        {loading && <LoadingState />}
        {error && <ErrorState message={error.message} />}

        {movie && (
          <div>
            {movie.backdropPath && (
              <img
                src={movie.backdropPath}
                alt={movie.title}
                style={{ width: "100%", maxHeight: 320, objectFit: "cover" }}
              />
            )}
            <div style={{ padding: "20px 24px 28px" }}>
              <h2 style={{ fontSize: 22, marginBottom: 6 }}>{movie.title}</h2>

              {movie.originalTitle !== movie.title && (
                <p style={{ color: "#888", fontSize: 13, marginBottom: 10 }}>
                  {movie.originalTitle}
                </p>
              )}

              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 14, fontSize: 13, color: "#aaa" }}>
                {movie.releaseDate && <span>📅 {movie.releaseDate}</span>}
                {movie.voteAverage !== undefined && (
                  <span>⭐ {movie.voteAverage.toFixed(1)} ({movie.voteCount?.toLocaleString()} votes)</span>
                )}
                {movie.originalLanguage && (
                  <span>🌐 {movie.originalLanguage.toUpperCase()}</span>
                )}
              </div>

              {movie.genres && movie.genres.length > 0 && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
                  {movie.genres.map((g) => (
                    <span key={g.id} style={genreTag}>{g.name}</span>
                  ))}
                </div>
              )}

              {movie.overview && (
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "#ccc" }}>
                  {movie.overview}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div style={{ padding: 40, textAlign: "center", color: "#aaa" }}>
      Loading movie details…
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div style={{ padding: 40, textAlign: "center", color: "#e50914" }}>
      Error: {message}
    </div>
  );
}

const genreTag: React.CSSProperties = {
  padding: "3px 10px",
  background: "#333",
  borderRadius: 20,
  fontSize: 12,
  color: "#ddd",
};
