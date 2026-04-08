# CrowdSorcerer API Examples

[![Free Tier Available](https://img.shields.io/badge/Free_Tier-1000_credits-brightgreen)](https://crowdsourcerer.rebaselabs.online/register)
[![API Docs](https://img.shields.io/badge/API_Docs-available-blue)](https://crowdsourcerer.rebaselabs.online/docs)
[![TypeScript SDK](https://img.shields.io/badge/npm-@crowdsourcerer/sdk-red)](https://www.npmjs.com/package/@crowdsourcerer/sdk)
[![Python SDK](https://img.shields.io/badge/pip-crowdsourcerer--sdk-blue)](https://pypi.org/project/crowdsourcerer-sdk/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**CrowdSorcerer** is an AI task API that handles web research, entity enrichment, document parsing, code execution, PII detection, and more -- all through a single unified endpoint.

Submit a task. Get structured results back. No infrastructure to manage.

## Quick Start

**TypeScript:**

```typescript
import { CrowdSorcerer } from "@crowdsourcerer/sdk";

const client = new CrowdSorcerer({
  apiKey: process.env.CROWDSOURCERER_API_KEY!,
});

// Submit a task and wait for the result
const task = await client.webResearch(
  { query: "latest AI developments 2026", max_results: 5 },
);

console.log(task.status);  // "completed"
console.log(task.output);  // structured research results
```

**Python:**

```python
import os
from crowdsourcerer import CrowdSorcerer

client = CrowdSorcerer(api_key=os.environ["CROWDSOURCERER_API_KEY"])

# Submit a task and wait for the result
task = client.tasks.create(
    type="web_research",
    input={"query": "latest AI developments 2026", "max_results": 5},
)
result = client.tasks.wait(task.task_id)

print(result.status)  # "completed"
print(result.output)  # structured research results
```

**curl:**

```bash
curl -X POST https://crowdsourcerer.rebaselabs.online/v1/tasks \
  -H "Authorization: Bearer $CROWDSOURCERER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"type": "web_research", "input": {"query": "latest AI developments 2026", "max_results": 5}}'
```

## Getting Started

1. **Create an account** at [crowdsourcerer.rebaselabs.online/register](https://crowdsourcerer.rebaselabs.online/register) -- every account gets **1,000 free credits** to start.
2. **Generate an API key** from your [dashboard](https://crowdsourcerer.rebaselabs.online/dashboard/api-keys).
3. **Set the environment variable:**
   ```bash
   export CROWDSOURCERER_API_KEY="cs_live_your_key_here"
   ```
4. **Install the SDK** (or use curl directly):
   ```bash
   # TypeScript / Node.js
   npm install @crowdsourcerer/sdk

   # Python
   pip install crowdsourcerer-sdk
   ```
5. **Run an example** from this repo.

## Available Task Types

| Task Type | Description | Example Use Case |
|-----------|-------------|-----------------|
| `web_research` | Search the web and return structured results | Market research, competitive analysis |
| `entity_lookup` | Enrich entity data (companies, people) | Lead enrichment, CRM data quality |
| `document_parse` | Extract text, tables, and structure from documents | Invoice processing, contract analysis |
| `llm_generate` | Generate text using large language models | Content creation, summarization |
| `pii_detect` | Find and mask personally identifiable information | Compliance, data anonymization |
| `screenshot` | Capture web page screenshots | Monitoring, archival, testing |
| `code_execute` | Run code in a sandboxed environment | Data processing, calculations |
| `data_transform` | Convert between data formats (CSV, JSON, etc.) | ETL pipelines, data migration |
| `audio_transcribe` | Transcribe audio files to text | Meeting notes, podcast indexing |
| `web_intel` | Extract metadata, links, and content from URLs | SEO analysis, link auditing |

## Examples in This Repo

### TypeScript (`typescript/`)

| File | Description |
|------|-------------|
| [`basic-task.ts`](./typescript/basic-task.ts) | Create a single task, poll for results |
| [`web-research.ts`](./typescript/web-research.ts) | Web research with webhook delivery |
| [`batch-processing.ts`](./typescript/batch-processing.ts) | Submit multiple tasks in batch |

### Python (`python/`)

| File | Description |
|------|-------------|
| [`basic_task.py`](./python/basic_task.py) | Create a single task, poll for results |
| [`web_research.py`](./python/web_research.py) | Web research with webhook delivery |
| [`batch_processing.py`](./python/batch_processing.py) | Submit multiple tasks in batch |

### curl (`curl/`)

| File | Description |
|------|-------------|
| [`examples.sh`](./curl/examples.sh) | All core API operations as curl one-liners |

## API Reference

**Base URL:** `https://crowdsourcerer.rebaselabs.online`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/v1/tasks` | Create a task |
| `GET` | `/v1/tasks/{id}` | Get task status and result |
| `POST` | `/v1/tasks/batch` | Create up to 50 tasks at once |
| `GET` | `/v1/tasks` | List your tasks (with filters) |
| `DELETE` | `/v1/tasks/{id}` | Cancel a pending task |
| `GET` | `/v1/credits/balance` | Check your credit balance |

Full API documentation: [crowdsourcerer.rebaselabs.online/docs](https://crowdsourcerer.rebaselabs.online/docs)

## Authentication

All requests require a Bearer token in the `Authorization` header:

```
Authorization: Bearer cs_live_your_key_here
```

API keys are managed from your [dashboard](https://crowdsourcerer.rebaselabs.online/dashboard/api-keys). You can create multiple keys with different scopes for different environments.

## Webhooks

CrowdSorcerer can deliver task results to your server via webhooks. Pass a `webhook_url` when creating a task:

```json
{
  "type": "web_research",
  "input": {"query": "AI trends 2026"},
  "webhook_url": "https://your-server.com/webhook"
}
```

Webhook payloads are signed with HMAC-SHA256 for verification. See the [web research examples](./typescript/web-research.ts) for implementation details.

## Links

- **Website:** [crowdsourcerer.rebaselabs.online](https://crowdsourcerer.rebaselabs.online)
- **API Docs:** [crowdsourcerer.rebaselabs.online/docs](https://crowdsourcerer.rebaselabs.online/docs)
- **Sign Up:** [crowdsourcerer.rebaselabs.online/register](https://crowdsourcerer.rebaselabs.online/register)
- **TypeScript SDK:** [@crowdsourcerer/sdk on npm](https://www.npmjs.com/package/@crowdsourcerer/sdk)
- **Python SDK:** [crowdsourcerer-sdk on PyPI](https://pypi.org/project/crowdsourcerer-sdk/)

## License

MIT -- see [LICENSE](./LICENSE).
