"""
CrowdSorcerer API -- Basic Task Example

Demonstrates creating a single task, polling for completion,
and reading the result using the Python SDK.

Usage:
    export CROWDSOURCERER_API_KEY="cs_live_..."
    python basic_task.py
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
    # -- 1. Create a PII detection task ------------------------------------
    print("Creating PII detection task...")

    task = client.tasks.create(
        type="pii_detect",
        input={"text": "John Smith lives at 123 Main St, SSN 123-45-6789"},
    )

    print(f"Task created: {task.task_id}")

    # -- 2. Wait for the result --------------------------------------------
    # The SDK polls automatically until the task completes or times out.
    print("Waiting for result...")

    result = client.tasks.wait(task.task_id)

    # -- 3. Read the result ------------------------------------------------
    print(f"\nStatus: {result.status}")
    print(f"Output: {result.output}")

    # -- 4. Check credit balance -------------------------------------------
    balance = client.credits.balance()
    print(f"\nRemaining credits: {balance.balance}")


if __name__ == "__main__":
    main()
