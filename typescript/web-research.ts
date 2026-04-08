/**
 * CrowdSorcerer API — Web Research with Webhook
 *
 * Demonstrates:
 *   - Using the typed webResearch() helper
 *   - Submitting a task with a webhook URL for async delivery
 *   - Using the runTask() method for synchronous polling
 *
 * Usage:
 *   export CROWDSOURCERER_API_KEY="cs_live_..."
 *   npx tsx web-research.ts
 */

import { CrowdSorcerer } from "@crowdsourcerer/sdk";

const apiKey = process.env.CROWDSOURCERER_API_KEY;
if (!apiKey) {
  console.error("Set CROWDSOURCERER_API_KEY environment variable");
  process.exit(1);
}

const client = new CrowdSorcerer({ apiKey });

async function main() {
  // ── Option A: Fire-and-forget with webhook ──────────────────────────────
  // The result will be POSTed to your webhook URL when ready.
  // Webhook payloads include an HMAC-SHA256 signature for verification.

  console.log("Submitting web research task with webhook...\n");

  const { task_id } = await client.submitTask({
    type: "web_research",
    input: {
      query: "latest AI developments 2026",
      max_results: 5,
    },
    priority: "normal",
    webhook_url: "https://your-server.com/webhooks/crowdsourcerer",
  });

  console.log(`Task ${task_id} submitted — result will be delivered to webhook.`);

  // ── Option B: Synchronous — submit and wait for the result ──────────────
  // Uses the SDK's built-in polling with configurable interval and timeout.

  console.log("\nRunning synchronous web research...\n");

  const task = await client.webResearch(
    { query: "AI trends in developer tools 2026", max_results: 3 },
  );

  console.log(`Status: ${task.status}`);
  console.log("Output:", JSON.stringify(task.output, null, 2));

  // ── Bonus: Entity lookup ────────────────────────────────────────────────

  console.log("\nRunning entity lookup...\n");

  const entity = await client.entityLookup(
    { entity: "OpenAI", fields: ["revenue", "employees", "founded"] },
  );

  console.log(`Status: ${entity.status}`);
  console.log("Output:", JSON.stringify(entity.output, null, 2));
}

main().catch(console.error);
