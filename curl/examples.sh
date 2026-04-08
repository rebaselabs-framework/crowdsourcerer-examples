#!/usr/bin/env bash
#
# CrowdSorcerer API -- curl Examples
#
# Quick-copy curl commands for testing the API directly.
# Set your API key first:
#
#   export CROWDSOURCERER_API_KEY="cs_live_..."
#
# Then run any section below, or source the whole file:
#
#   bash examples.sh

set -euo pipefail

BASE_URL="https://crowdsourcerer.rebaselabs.online"

if [ -z "${CROWDSOURCERER_API_KEY:-}" ]; then
  echo "Error: Set CROWDSOURCERER_API_KEY environment variable"
  echo "  export CROWDSOURCERER_API_KEY=\"cs_live_...\""
  exit 1
fi

AUTH="Authorization: Bearer $CROWDSOURCERER_API_KEY"
CT="Content-Type: application/json"

echo "=== CrowdSorcerer API curl Examples ==="
echo ""

# ── 1. Create a task ─────────────────────────────────────────────────────

echo "--- Create a web research task ---"
TASK_RESPONSE=$(curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "web_research",
    "input": {"query": "latest AI developments 2026", "max_results": 5},
    "priority": "normal"
  }')

echo "$TASK_RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$TASK_RESPONSE"
TASK_ID=$(echo "$TASK_RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin)['task_id'])" 2>/dev/null || echo "")
echo ""

# ── 2. Get task status ───────────────────────────────────────────────────

if [ -n "$TASK_ID" ]; then
  echo "--- Get task status ($TASK_ID) ---"
  curl -s -X GET "$BASE_URL/v1/tasks/$TASK_ID" \
    -H "$AUTH" | python3 -m json.tool 2>/dev/null
  echo ""
fi

# ── 3. List your tasks ──────────────────────────────────────────────────

echo "--- List tasks ---"
curl -s -X GET "$BASE_URL/v1/tasks?limit=5" \
  -H "$AUTH" | python3 -m json.tool 2>/dev/null
echo ""

# ── 4. Entity lookup ────────────────────────────────────────────────────

echo "--- Entity lookup ---"
curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "entity_lookup",
    "input": {"entity": "OpenAI", "fields": ["revenue", "employees", "founded"]}
  }' | python3 -m json.tool 2>/dev/null
echo ""

# ── 5. PII detection ────────────────────────────────────────────────────

echo "--- PII detection ---"
curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "pii_detect",
    "input": {"text": "John Smith lives at 123 Main St, SSN 123-45-6789"}
  }' | python3 -m json.tool 2>/dev/null
echo ""

# ── 6. LLM generation ───────────────────────────────────────────────────

echo "--- LLM generation ---"
curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "llm_generate",
    "input": {"prompt": "Summarize the key trends in AI for 2026", "max_tokens": 500}
  }' | python3 -m json.tool 2>/dev/null
echo ""

# ── 7. Screenshot ────────────────────────────────────────────────────────

echo "--- Screenshot ---"
curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "screenshot",
    "input": {"url": "https://example.com", "width": 1280, "height": 720}
  }' | python3 -m json.tool 2>/dev/null
echo ""

# ── 8. Code execution ───────────────────────────────────────────────────

echo "--- Code execution ---"
curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "code_execute",
    "input": {"language": "python", "code": "print(sum(range(100)))"}
  }' | python3 -m json.tool 2>/dev/null
echo ""

# ── 9. Data transform ───────────────────────────────────────────────────

echo "--- Data transform (CSV to JSON) ---"
curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "data_transform",
    "input": {
      "input_format": "csv",
      "output_format": "json",
      "data": "name,age\nAlice,30\nBob,25"
    }
  }' | python3 -m json.tool 2>/dev/null
echo ""

# ── 10. Document parsing ────────────────────────────────────────────────

echo "--- Document parsing ---"
curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "document_parse",
    "input": {"url": "https://example.com/doc.pdf", "extract": ["tables", "text"]}
  }' | python3 -m json.tool 2>/dev/null
echo ""

# ── 11. Check credit balance ────────────────────────────────────────────

echo "--- Credit balance ---"
curl -s -X GET "$BASE_URL/v1/credits/balance" \
  -H "$AUTH" | python3 -m json.tool 2>/dev/null
echo ""

# ── 12. Batch task submission ────────────────────────────────────────────

echo "--- Batch submit (3 tasks) ---"
curl -s -X POST "$BASE_URL/v1/tasks/batch" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "tasks": [
      {"type": "pii_detect", "input": {"text": "Call me at 555-0199"}},
      {"type": "code_execute", "input": {"language": "python", "code": "print(2**10)"}},
      {"type": "llm_generate", "input": {"prompt": "Hello, world!", "max_tokens": 50}}
    ]
  }' | python3 -m json.tool 2>/dev/null
echo ""

# ── 13. Task with webhook ───────────────────────────────────────────────

echo "--- Task with webhook URL ---"
curl -s -X POST "$BASE_URL/v1/tasks" \
  -H "$AUTH" \
  -H "$CT" \
  -d '{
    "type": "web_research",
    "input": {"query": "AI trends 2026"},
    "webhook_url": "https://your-server.com/webhooks/crowdsourcerer"
  }' | python3 -m json.tool 2>/dev/null
echo ""

echo "=== Done ==="
