/**
 * CrowdSorcerer API — Basic Task Example
 *
 * Demonstrates creating a single task, polling for completion,
 * and reading the result using the TypeScript SDK.
 *
 * Usage:
 *   export CROWDSOURCERER_API_KEY="cs_live_..."
 *   npx tsx basic-task.ts
 */

import { CrowdSorcerer } from "@crowdsourcerer/sdk";

const apiKey = process.env.CROWDSOURCERER_API_KEY;
if (!apiKey) {
  console.error("Set CROWDSOURCERER_API_KEY environment variable");
  process.exit(1);
}

const client = new CrowdSorcerer({ apiKey });

async function main() {
  // ── 1. Create a PII detection task ──────────────────────────────────────
  console.log("Creating PII detection task...");

  const { task_id } = await client.submitTask({
    type: "pii_detect",
    input: {
      text: "John Smith lives at 123 Main St, SSN 123-45-6789",
    },
    priority: "normal",
  });

  console.log(`Task created: ${task_id}`);

  // ── 2. Poll until completed ─────────────────────────────────────────────
  console.log("Waiting for result...");

  let task = await client.getTask(task_id);
  while (task.status !== "completed" && task.status !== "failed") {
    await new Promise((r) => setTimeout(r, 2000));
    task = await client.getTask(task_id);
    console.log(`  Status: ${task.status}`);
  }

  // ── 3. Read the result ──────────────────────────────────────────────────
  if (task.status === "completed") {
    console.log("\nResult:", JSON.stringify(task.output, null, 2));
  } else {
    console.error("\nTask failed:", task.error);
  }

  // ── 4. Check credit balance ─────────────────────────────────────────────
  const credits = await client.getCredits();
  console.log(`\nRemaining credits: ${credits.balance}`);
}

main().catch(console.error);
