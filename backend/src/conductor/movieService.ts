/**
 * Fires Conductor workflows and maps the TMDb responses to GraphQL types.
 */
import { runWorkflowAndWait } from "./client";
import { config } from "../config";
import type {
  Movie,
  MoviePage,
  Genre,
  TmdbMovie,
  TmdbMoviePage,
  TmdbGenre,
} from "../types";

const IMAGE_BASE = `${config.tmdb.imageBaseUrl}/w500`;

function toMovie(raw: TmdbMovie): Movie {
  return {
    id: raw.id,
    title: raw.title,
    overview: raw.overview,
    posterPath: raw.poster_path ? `${IMAGE_BASE}${raw.poster_path}` : null,
    backdropPath: raw.backdrop_path
      ? `${config.tmdb.imageBaseUrl}/original${raw.backdrop_path}`
      : null,
    releaseDate: raw.release_date,
    voteAverage: raw.vote_average,
    voteCount: raw.vote_count,
    popularity: raw.popularity,
    adult: raw.adult,
    originalLanguage: raw.original_language,
    originalTitle: raw.original_title,
    genreIds: raw.genre_ids,
    genres: raw.genres?.map((g) => ({ id: g.id, name: g.name })),
  };
}

function toMoviePage(raw: TmdbMoviePage): MoviePage {
  return {
    results: raw.results.map(toMovie),
    page: raw.page,
    totalPages: raw.total_pages,
    totalResults: raw.total_results,
  };
}

function extractBody<T>(workflowOutput: Record<string, unknown>): T {
  const body = workflowOutput["body"];
  if (!body) throw new Error("Conductor workflow returned no body");
  return (typeof body === "string" ? JSON.parse(body) : body) as T;
}

async function runMovieWorkflow<T>(
  workflowName: string,
  extraInput: Record<string, unknown> = {}
): Promise<T> {
  const status = await runWorkflowAndWait({
    name: workflowName,
    input: { apiKey: config.tmdb.apiKey, page: 1, ...extraInput },
  });

  if (status.status !== "COMPLETED") {
    throw new Error(
      `Workflow ${workflowName} ended with status ${status.status}: ${status.reasonForIncompletion ?? ""}`
    );
  }

  return extractBody<T>(status.output ?? {});
}

// ── Public service methods ─────────────────────────────────────────────────

export async function getPopularMovies(page = 1): Promise<MoviePage> {
  const raw = await runMovieWorkflow<TmdbMoviePage>("GET_POPULAR_MOVIES", { page });
  return toMoviePage(raw);
}

export async function getTopRatedMovies(page = 1): Promise<MoviePage> {
  const raw = await runMovieWorkflow<TmdbMoviePage>("GET_TOP_RATED_MOVIES", { page });
  return toMoviePage(raw);
}

export async function getNowPlayingMovies(page = 1): Promise<MoviePage> {
  const raw = await runMovieWorkflow<TmdbMoviePage>("GET_NOW_PLAYING_MOVIES", { page });
  return toMoviePage(raw);
}

export async function getUpcomingMovies(page = 1): Promise<MoviePage> {
  const raw = await runMovieWorkflow<TmdbMoviePage>("GET_UPCOMING_MOVIES", { page });
  return toMoviePage(raw);
}

export async function searchMovies(query: string, page = 1): Promise<MoviePage> {
  const raw = await runMovieWorkflow<TmdbMoviePage>("SEARCH_MOVIES", {
    query: encodeURIComponent(query),
    page,
  });
  return toMoviePage(raw);
}

export async function getMovieDetail(movieId: number): Promise<Movie> {
  const raw = await runMovieWorkflow<TmdbMovie>("GET_MOVIE_DETAIL", { movieId });
  return toMovie(raw);
}

export async function getGenres(): Promise<Genre[]> {
  const raw = await runMovieWorkflow<{ genres: TmdbGenre[] }>("GET_GENRES");
  return raw.genres;
}
