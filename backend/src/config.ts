import dotenv from "dotenv";
dotenv.config();

export const config = {
  tmdb: {
    apiKey: process.env.TMDB_API_KEY ?? "",
    baseUrl: "https://api.themoviedb.org/3",
    imageBaseUrl: "https://image.tmdb.org/t/p",
  },
  conductor: {
    baseUrl: process.env.CONDUCTOR_BASE_URL ?? "http://localhost:8080/api",
    /** How long (ms) to wait between polling workflow status */
    pollIntervalMs: 500,
    /** Maximum time (ms) to wait for a workflow to finish */
    timeoutMs: 15_000,
  },
  server: {
    port: parseInt(process.env.PORT ?? "4000", 10),
  },
};
