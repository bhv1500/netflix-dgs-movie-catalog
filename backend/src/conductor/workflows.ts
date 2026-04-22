/**
 * Conductor workflow definitions.
 *
 * Each workflow uses Conductor's built-in HTTP system task to call TMDb's
 * REST API directly — no custom worker process required.
 *
 * Workflow input schema:
 *   { apiKey: string, page?: number, query?: string, movieId?: number }
 *
 * After COMPLETED, the TMDb response body lives at:
 *   workflow.tasks[0].outputData.response.body
 */
import { config } from "../config";

const TMDB = config.tmdb.baseUrl;

// Helper to build a single-HTTP-task workflow
function httpWorkflow(name: string, uriTemplate: string) {
  return {
    name,
    description: `Fetch TMDb ${name}`,
    version: 1,
    tasks: [
      {
        name: "http_task",
        taskReferenceName: "http_ref",
        type: "HTTP",
        inputParameters: {
          http_request: {
            uri: uriTemplate,
            method: "GET",
            accept: "application/json",
            contentType: "application/json",
            connectionTimeOut: 5000,
            readTimeOut: 5000,
          },
        },
      },
    ],
    inputParameters: ["apiKey", "page", "query", "movieId"],
    outputParameters: {
      body: "${http_ref.output.response.body}",
      statusCode: "${http_ref.output.response.statusCode}",
    },
    schemaVersion: 2,
    restartable: true,
    ownerEmail: "dev@moviecatalog.local",
    timeoutPolicy: "ALERT_ONLY",
    timeoutSeconds: 30,
  };
}

export const workflowDefinitions = [
  httpWorkflow(
    "GET_POPULAR_MOVIES",
    `${TMDB}/movie/popular?api_key=\${workflow.input.apiKey}&page=\${workflow.input.page}`
  ),
  httpWorkflow(
    "GET_TOP_RATED_MOVIES",
    `${TMDB}/movie/top_rated?api_key=\${workflow.input.apiKey}&page=\${workflow.input.page}`
  ),
  httpWorkflow(
    "GET_NOW_PLAYING_MOVIES",
    `${TMDB}/movie/now_playing?api_key=\${workflow.input.apiKey}&page=\${workflow.input.page}`
  ),
  httpWorkflow(
    "GET_UPCOMING_MOVIES",
    `${TMDB}/movie/upcoming?api_key=\${workflow.input.apiKey}&page=\${workflow.input.page}`
  ),
  httpWorkflow(
    "SEARCH_MOVIES",
    `${TMDB}/search/movie?api_key=\${workflow.input.apiKey}&query=\${workflow.input.query}&page=\${workflow.input.page}`
  ),
  httpWorkflow(
    "GET_MOVIE_DETAIL",
    `${TMDB}/movie/\${workflow.input.movieId}?api_key=\${workflow.input.apiKey}`
  ),
  httpWorkflow(
    "GET_GENRES",
    `${TMDB}/genre/movie/list?api_key=\${workflow.input.apiKey}`
  ),
];
