import { useState } from "react";
import type { Movie } from "../types";

interface Props {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

const PLACEHOLDER = "https://placehold.co/200x300/222222/666666?text=No+Image";

export function MovieCard({ movie, onClick }: Props) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);

  const year = movie.releaseDate?.slice(0, 4) ?? "—";
  const rating = movie.voteAverage?.toFixed(1) ?? "—";

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 6,
        overflow: "hidden",
        cursor: "pointer",
        background: "#1a1a1a",
        transform: hovered ? "scale(1.04)" : "scale(1)",
        transition: "transform 0.2s",
        aspectRatio: "2/3",
        zIndex: hovered ? 2 : 1,
      }}
      onClick={() => onClick(movie)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={imgError || !movie.posterPath ? PLACEHOLDER : movie.posterPath}
        alt={movie.title}
        onError={() => setImgError(true)}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        loading="lazy"
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "24px 10px 10px",
          background: "linear-gradient(transparent, rgba(0,0,0,0.92))",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.2s",
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            lineHeight: 1.3,
            marginBottom: 4,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {movie.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#aaa" }}>
          <span>{year}</span>
          <span style={{ color: "#f5c518", fontWeight: 600 }}>★ {rating}</span>
        </div>
      </div>
    </div>
  );
}
