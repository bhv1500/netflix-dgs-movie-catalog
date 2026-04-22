import { gql } from "@apollo/client";

const MOVIE_FRAGMENT = gql`
  fragment MovieFields on Movie {
    id
    title
    overview
    posterPath
    backdropPath
    releaseDate
    voteAverage
    voteCount
    popularity
    originalLanguage
  }
`;

const PAGE_FRAGMENT = gql`
  ${MOVIE_FRAGMENT}
  fragment PageFields on MoviePage {
    results {
      ...MovieFields
    }
    page
    totalPages
    totalResults
  }
`;

export const GET_POPULAR_MOVIES = gql`
  ${PAGE_FRAGMENT}
  query GetPopularMovies($page: Int) {
    popularMovies(page: $page) {
      ...PageFields
    }
  }
`;

export const GET_TOP_RATED_MOVIES = gql`
  ${PAGE_FRAGMENT}
  query GetTopRatedMovies($page: Int) {
    topRatedMovies(page: $page) {
      ...PageFields
    }
  }
`;

export const GET_NOW_PLAYING_MOVIES = gql`
  ${PAGE_FRAGMENT}
  query GetNowPlayingMovies($page: Int) {
    nowPlayingMovies(page: $page) {
      ...PageFields
    }
  }
`;

export const GET_UPCOMING_MOVIES = gql`
  ${PAGE_FRAGMENT}
  query GetUpcomingMovies($page: Int) {
    upcomingMovies(page: $page) {
      ...PageFields
    }
  }
`;

export const SEARCH_MOVIES = gql`
  ${PAGE_FRAGMENT}
  query SearchMovies($query: String!, $page: Int) {
    searchMovies(query: $query, page: $page) {
      ...PageFields
    }
  }
`;

export const GET_MOVIE_DETAIL = gql`
  query GetMovieDetail($id: Int!) {
    movie(id: $id) {
      id
      title
      overview
      posterPath
      backdropPath
      releaseDate
      voteAverage
      voteCount
      popularity
      originalLanguage
      originalTitle
      adult
      genres {
        id
        name
      }
    }
  }
`;
