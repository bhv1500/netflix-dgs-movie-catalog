import {
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  searchMovies,
  getMovieDetail,
  getGenres,
} from "../conductor/movieService";

export const resolvers = {
  Query: {
    popularMovies: (_: unknown, { page }: { page?: number }) =>
      getPopularMovies(page ?? 1),

    topRatedMovies: (_: unknown, { page }: { page?: number }) =>
      getTopRatedMovies(page ?? 1),

    nowPlayingMovies: (_: unknown, { page }: { page?: number }) =>
      getNowPlayingMovies(page ?? 1),

    upcomingMovies: (_: unknown, { page }: { page?: number }) =>
      getUpcomingMovies(page ?? 1),

    searchMovies: (_: unknown, { query, page }: { query: string; page?: number }) =>
      searchMovies(query, page ?? 1),

    movie: (_: unknown, { id }: { id: number }) => getMovieDetail(id),

    genres: () => getGenres(),
  },
};
