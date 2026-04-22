import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const link = new HttpLink({
  // In dev, Vite proxies /graphql → http://localhost:4000/graphql
  uri: "/graphql",
});

export const client = new ApolloClient({
  link,
  cache: new InMemoryCache({
    typePolicies: {
      MoviePage: {
        // cache pages separately by field name + args
        keyFields: false,
      },
    },
  }),
});
