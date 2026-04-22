export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  overview?: string;
  posterPath?: string;
  backdropPath?: string;
  releaseDate?: string;
  voteAverage?: number;
  voteCount?: number;
  popularity?: number;
  adult?: boolean;
  originalLanguage?: string;
  originalTitle?: string;
  genreIds?: number[];
  genres?: Genre[];
}

export interface MoviePage {
  results: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}

export type Category =
  | "popular"
  | "topRated"
  | "nowPlaying"
  | "upcoming"
  | "search";
