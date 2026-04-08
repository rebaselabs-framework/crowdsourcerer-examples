"""
CrowdSorcerer API -- Web Research Example

Demonstrates:
  - Creating a web research task
  - Submitting with a webhook URL for async delivery
  - Using typed convenience helpers
  - Entity enrichment

Usage:
    export CROWDSOURCERER_API_KEY="cs_live_..."
    python web_research.py
"""

import os
import sys

from crowdsourcerer import CrowdSorcerer

api_key = os.environ.get("CROWDSOURCERER_API_KEY")
if not api_key:
    print("Set CROWDSOURCERER_API_KEY environment variable")
    sys.exit(1)

client = CrowdSorcerer(api_key=api_key)


def main():
    # -- Option A: Fire-and-forget with webhook ----------------------------
    # The result will be POSTed to your webhook URL when ready.
    # Webhook payloads include an HMAC-SHA256 signature for verification.

    print("Submitting web research task with webhook...\n")

    task = client.tasks.create(
        type="web_research",
        input={"query": "latest AI developments 2026", "max_results": 5},
        webhook_url="https://your-server.com/webhooks/crowdsourcerer",
    )

    print(f"Task {task.task_id} submitted -- result will be delivered to webhook.")

    # -- Option B: Synchronous -- submit and wait for the result -----------
    print("\nRunning synchronous web research...\n")

    task = client.tasks.create(
        type="web_research",
        input={"query": "AI trends in developer tools 2026", "max_results": 3},
    )
    result = client.tasks.wait(task.task_id)

    print(f"Status: {result.status}")
    print(f"Output: {result.output}")

    # -- Entity lookup using convenience helper ----------------------------
    print("\nRunning entity lookup...\n")

    entity_task = client.tasks.create(
        type="entity_lookup",
        input={
            "entity": "OpenAI",
            "fields": ["revenue", "employees", "founded"],
        },
    )
    entity_result = client.tasks.wait(entity_task.task_id)

    print(f"Status: {entity_result.status}")
    print(f"Output: {entity_result.output}")


if __name__ == "__main__":
    main()
