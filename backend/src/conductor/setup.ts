/**
 * Registers all workflow definitions with the Conductor server.
 * Run once on startup (or independently via: npm run setup-conductor).
 */
import axios from "axios";
import { registerWorkflow } from "./client";
import { workflowDefinitions } from "./workflows";
import { config } from "../config";

async function waitForConductor(maxWaitMs = 60_000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    try {
      await axios.get(`${config.conductor.baseUrl}/health`);
      console.log("[Conductor] Server is healthy.");
      return;
    } catch {
      console.log("[Conductor] Waiting for server to become available...");
      await new Promise((r) => setTimeout(r, 3_000));
    }
  }
  throw new Error("Conductor server did not become available in time.");
}

export async function setupConductor(): Promise<void> {
  await waitForConductor();

  console.log(`[Conductor] Registering ${workflowDefinitions.length} workflows...`);

  for (const wf of workflowDefinitions) {
    try {
      await registerWorkflow(wf);
      console.log(`  ✓ ${wf.name}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`  ✗ ${wf.name} — ${msg}`);
    }
  }

  console.log("[Conductor] Setup complete.");
}

// Allow running this file directly
if (require.main === module) {
  setupConductor().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
