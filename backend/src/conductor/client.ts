/**
 * Thin wrapper around the Netflix Conductor REST API.
 * Docs: https://conductor.netflix.com/reference-docs/api/
 */
import axios, { AxiosInstance } from "axios";
import { config } from "../config";

const http: AxiosInstance = axios.create({
  baseURL: config.conductor.baseUrl,
  headers: { "Content-Type": "application/json" },
});

// ── Workflow definitions ───────────────────────────────────────────────────

export async function registerWorkflow(definition: object): Promise<void> {
  await http.put("/metadata/workflow", [definition]);
}

export async function registerTaskDef(definitions: object[]): Promise<void> {
  await http.post("/metadata/taskdefs", definitions);
}

// ── Workflow execution ─────────────────────────────────────────────────────

export interface StartWorkflowRequest {
  name: string;
  version?: number;
  input: Record<string, unknown>;
}

export async function startWorkflow(req: StartWorkflowRequest): Promise<string> {
  const res = await http.post<string>("/workflow", {
    name: req.name,
    version: req.version ?? 1,
    input: req.input,
  });
  return res.data; // returns workflow execution ID
}

export interface WorkflowStatus {
  workflowId: string;
  status: "RUNNING" | "COMPLETED" | "FAILED" | "TIMED_OUT" | "TERMINATED" | "PAUSED";
  output?: Record<string, unknown>;
  tasks?: WorkflowTask[];
  reasonForIncompletion?: string;
}

export interface WorkflowTask {
  taskType: string;
  taskReferenceName: string;
  status: string;
  outputData?: Record<string, unknown>;
}

export async function getWorkflowStatus(workflowId: string): Promise<WorkflowStatus> {
  const res = await http.get<WorkflowStatus>(`/workflow/${workflowId}`);
  return res.data;
}

// ── Poll until terminal ────────────────────────────────────────────────────

export async function runWorkflowAndWait(
  req: StartWorkflowRequest
): Promise<WorkflowStatus> {
  const workflowId = await startWorkflow(req);

  const deadline = Date.now() + config.conductor.timeoutMs;

  while (Date.now() < deadline) {
    await sleep(config.conductor.pollIntervalMs);
    const status = await getWorkflowStatus(workflowId);

    if (
      status.status === "COMPLETED" ||
      status.status === "FAILED" ||
      status.status === "TIMED_OUT" ||
      status.status === "TERMINATED"
    ) {
      return status;
    }
  }

  throw new Error(`Workflow ${workflowId} did not finish within ${config.conductor.timeoutMs}ms`);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
