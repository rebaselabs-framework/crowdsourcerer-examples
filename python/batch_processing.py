"""
CrowdSorcerer API -- Batch Task Processing

Demonstrates:
  - Submitting multiple tasks via the batch endpoint
  - Polling multiple tasks concurrently
  - Using different task types in a single batch

Usage:
    export CROWDSOURCERER_API_KEY="cs_live_..."
    python batch_processing.py
"""

import os
import sys
import time
from concurrent.futures import ThreadPoolExecutor

from crowdsourcerer import CrowdSorcerer

api_key = os.environ.get("CROWDSOURCERER_API_KEY")
if not api_key:
    print("Set CROWDSOURCERER_API_KEY environment variable")
    sys.exit(1)

client = CrowdSorcerer(api_key=api_key)


def wait_for_task(task_id: str) -> dict:
    """Poll a single task until it completes or fails."""
    deadline = time.time() + 300  # 5 minute timeout
    while time.time() < deadline:
        task = client.tasks.get(task_id)
        if task.status in ("completed", "failed"):
            return {"task_id": str(task.id), "type": task.type, "status": task.status, "output": task.output}
        time.sleep(2)
    return {"task_id": task_id, "status": "timeout", "output": None}


def main():
    # -- 1. Define a batch of tasks ----------------------------------------
    tasks = [
        {
            "type": "web_research",
            "input": {"query": "quantum computing breakthroughs 2026", "max_results": 3},
            "priority": "normal",
        },
        {
            "type": "entity_lookup",
            "input": {"entity": "Anthropic", "fields": ["revenue", "employees", "founded"]},
            "priority": "normal",
        },
        {
            "type": "llm_generate",
            "input": {
                "prompt": "Summarize the key trends in AI for 2026 in 3 bullet points",
                "max_tokens": 300,
            },
            "priority": "normal",
        },
        {
            "type": "pii_detect",
            "input": {"text": "Contact Jane Doe at jane.doe@example.com or 555-0123"},
            "priority": "normal",
        },
        {
            "type": "data_transform",
            "input": {
                "input_format": "csv",
                "output_format": "json",
                "data": "name,age,city\nAlice,30,NYC\nBob,25,SF\nCarol,35,London",
            },
            "priority": "normal",
        },
    ]

    # -- 2. Submit via batch endpoint --------------------------------------
    print(f"Submitting batch of {len(tasks)} tasks...\n")

    batch = client.tasks.create_batch(tasks)
    task_ids = [t["task_id"] for t in batch.tasks]

    for t in batch.tasks:
        print(f"  Created: {t['task_id']} ({t['type']})")

    # -- 3. Poll all tasks in parallel -------------------------------------
    print("\nWaiting for all tasks to complete...\n")

    with ThreadPoolExecutor(max_workers=5) as pool:
        results = list(pool.map(wait_for_task, task_ids))

    # -- 4. Print results --------------------------------------------------
    for r in results:
        print(f"[{r['type']}] {r['status']}")
        if r["status"] == "completed":
            output_str = str(r["output"])
            print(f"  Output: {output_str[:200]}")
        elif r["status"] == "failed":
            print(f"  Error: {r.get('error', 'unknown')}")
        print()

    # -- 5. Summary --------------------------------------------------------
    completed = sum(1 for r in results if r["status"] == "completed")
    failed = sum(1 for r in results if r["status"] == "failed")
    print(f"Done: {completed} completed, {failed} failed out of {len(results)} tasks.")

    balance = client.credits.balance()
    print(f"Remaining credits: {balance.balance}")


if __name__ == "__main__":
    main()
