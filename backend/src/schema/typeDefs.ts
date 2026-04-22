export const typeDefs = /* GraphQL */ `
  type Query {
    popularMovies(page: Int): MoviePage!
    topRatedMovies(page: Int): MoviePage!
    nowPlayingMovies(page: Int): MoviePage!
    upcomingMovies(page: Int): MoviePage!
    searchMovies(query: String!, page: Int): MoviePage!
    movie(id: Int!): Movie
    genres: [Genre!]!
  }

  type MoviePage {
    results: [Movie!]!
    page: Int!
    totalPages: Int!
    totalResults: Int!
  }

  type Movie {
    id: Int!
    title: String!
    overview: String
    posterPath: String
    backdropPath: String
    releaseDate: String
    voteAverage: Float
    voteCount: Int
    popularity: Float
    adult: Boolean
    originalLanguage: String
    originalTitle: String
    genreIds: [Int]
    genres: [Genre]
  }

  type Genre {
    id: Int!
    name: String!
  }
`;
