---
name: codex
description: Specialized tracker and technical curator for the OpenAI Codex, Operator, and reasoning model ecosystem (o1/o3 series, Swarm multi-agent framework, Assistants API, and Realtime audio/code workflows). Strips demo hype and verifies true developer availability.
metadata:
  icon: code
---

# Codex & OpenAI Agent Skill (`codex`)

This skill tracks, investigates, and curates high-signal engineering updates from OpenAI, specifically focused on **Codex**, ChatGPT Operator/Agents, reasoning architectures (o-series), and developer APIs.

---

## Core Focus Areas

1. **Coding & Reasoning Models**:
   - OpenAI o1, o3, and Codex-derived specialized code generation models.
   - Chain-of-thought token costs, reasoning effort toggles (`low`, `medium`, `high`), and benchmark reproducibility.
2. **Agentic Tooling & Frameworks**:
   - OpenAI Swarm (lightweight multi-agent orchestration) and Assistants API v2.
   - ChatGPT Operator (browser-use and computer agent capabilities) verified against real user tasks.
3. **Realtime & Structured Output APIs**:
   - Structured JSON schema guarantees (`response_format: json_schema`).
   - WebRTC/WebSocket Realtime API for bidirectional voice and code streaming.
4. **Reproducible Developer Artifacts**:
   - Python/Node.js OpenAI SDK scripts, valid Pydantic schemas, and Swarm agent definitions.

---

## Trigger Phrases

Activate this skill when the user says:
- `"track codex"` or `"codex updates"`
- `"run codex skill"` or `"/codex"`
- `"openai agent releases"` or `"what's new in codex"`
- `"curate codex news for all ai"`

---

## Curation & Fact-Checking Workflow

When invoked:

### Step 1: Ingestion & Verification
- Check official OpenAI release notes, API status changelogs, and verified developer community testing.
- Discard staged demo videos; verify whether features are publicly gated, tier-limited, or in closed waitlists.

### Step 2: "What Actually Changed" Extraction
- Deliver a clear summary of pricing, context, or reasoning speed without hype.
- Example: *"OpenAI o3-mini enabled 100% deterministic Structured Outputs with zero format-repair retries at 1/5th the token cost of o1-preview."*

### Step 3: Reproducible Artifact Delivery
Include tested code snippets:
```python
from openai import OpenAI
from pydantic import BaseModel

class CodePatch(BaseModel):
    file_path: str
    diff: str
    explanation: str

client = OpenAI()
response = client.beta.chat.completions.parse(
    model="o3-mini",
    messages=[{"role": "user", "content": "Generate fix for PR #42"}],
    response_format=CodePatch,
)
```

### Step 4: Output Formatting
Formats the findings into the All AI MDX format with `category: "codex"`.
