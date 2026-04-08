/**
 * CrowdSorcerer API — Batch Task Processing
 *
 * Demonstrates:
 *   - Submitting multiple tasks at once via the batch endpoint
 *   - Polling multiple tasks in parallel
 *   - Using different task types in a single batch
 *
 * Usage:
 *   export CROWDSOURCERER_API_KEY="cs_live_..."
 *   npx tsx batch-processing.ts
 */

import { CrowdSorcerer } from "@crowdsourcerer/sdk";

const apiKey = process.env.CROWDSOURCERER_API_KEY;
if (!apiKey) {
  console.error("Set CROWDSOURCERER_API_KEY environment variable");
  process.exit(1);
}

const client = new CrowdSorcerer({ apiKey });

async function main() {
  // ── 1. Define a batch of tasks ──────────────────────────────────────────
  // The batch endpoint accepts up to 50 tasks in a single request.

  const tasks = [
    {
      type: "web_research",
      input: { query: "quantum computing breakthroughs 2026", max_results: 3 },
      priority: "normal",
    },
    {
      type: "entity_lookup",
      input: { entity: "Anthropic", fields: ["revenue", "employees", "founded"] },
      priority: "normal",
    },
    {
      type: "llm_generate",
      input: {
        prompt: "Summarize the key trends in AI for 2026 in 3 bullet points",
        max_tokens: 300,
      },
      priority: "normal",
    },
    {
      type: "pii_detect",
      input: {
        text: "Contact Jane Doe at jane.doe@example.com or 555-0123",
      },
      priority: "normal",
    },
    {
      type: "data_transform",
      input: {
        input_format: "csv",
        output_format: "json",
        data: "name,age,city\nAlice,30,NYC\nBob,25,SF\nCarol,35,London",
      },
      priority: "normal",
    },
  ];

  // ── 2. Submit all tasks ─────────────────────────────────────────────────
  console.log(`Submitting batch of ${tasks.length} tasks...\n`);

  // Submit each task individually (or use the batch endpoint via fetch)
  const taskIds: string[] = [];
  for (const taskDef of tasks) {
    const { task_id } = await client.submitTask(taskDef as any);
    console.log(`  Created: ${task_id} (${taskDef.type})`);
    taskIds.push(task_id);
  }

  // ── 3. Poll all tasks in parallel ───────────────────────────────────────
  console.log("\nWaiting for all tasks to complete...\n");

  const results = await Promise.all(
    taskIds.map(async (id) => {
      const deadline = Date.now() + 5 * 60_000; // 5 min timeout
      while (Date.now() < deadline) {
        const task = await client.getTask(id);
        if (task.status === "completed" || task.status === "failed") {
          return task;
        }
        await new Promise((r) => setTimeout(r, 2000));
      }
      throw new Error(`Task ${id} timed out`);
    })
  );

  // ── 4. Print results ───────────────────────────────────────────────────
  for (const result of results) {
    console.log(`[${result.type}] ${result.status}`);
    if (result.status === "completed") {
      console.log("  Output:", JSON.stringify(result.output, null, 2).slice(0, 200));
    } else {
      console.log("  Error:", result.error);
    }
    console.log();
  }

  // ── 5. Summary ──────────────────────────────────────────────────────────
  const completed = results.filter((r) => r.status === "completed").length;
  const failed = results.filter((r) => r.status === "failed").length;
  console.log(`Done: ${completed} completed, ${failed} failed out of ${results.length} tasks.`);

  const credits = await client.getCredits();
  console.log(`Remaining credits: ${credits.balance}`);
}

main().catch(console.error);
