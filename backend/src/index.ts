import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import bodyParser from "body-parser";

import { typeDefs } from "./schema/typeDefs";
import { resolvers } from "./schema/resolvers";
import { setupConductor } from "./conductor/setup";
import { config } from "./config";

async function bootstrap() {
  if (!config.tmdb.apiKey) {
    console.error(
      "[Error] TMDB_API_KEY is not set. Copy .env.example → .env and add your key."
    );
    process.exit(1);
  }

  // Register Conductor workflows (idempotent — safe to run every startup)
  await setupConductor();

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  const app = express();

  app.use(
    cors({
      origin: ["http://localhost:5173", "http://localhost:3000"],
      credentials: true,
    })
  );

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use(
    "/graphql",
    bodyParser.json(),
    expressMiddleware(server, {
      context: async () => ({}),
    })
  );

  app.listen(config.server.port, () => {
    console.log(`
  ┌─────────────────────────────────────────────────────┐
  │  Movie Catalog GraphQL API                          │
  │  GraphQL endpoint : http://localhost:${config.server.port}/graphql   │
  │  Apollo Sandbox   : http://localhost:${config.server.port}/graphql   │
  │  Conductor UI     : http://localhost:5000            │
  └─────────────────────────────────────────────────────┘
    `);
  });
}

bootstrap().catch((err) => {
  console.error("[Fatal]", err);
  process.exit(1);
});
