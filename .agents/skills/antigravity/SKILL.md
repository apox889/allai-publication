---
name: antigravity
description: Specialized tracker and technical curator for the Google DeepMind Antigravity & Gemini ecosystem (AGY CLI, Antigravity IDE, agentic sidecars, skills, swarm coordination, and Gemini API advances).
metadata:
  icon: hub
---

# Antigravity Ecosystem Skill (`antigravity`)

This skill tracks, investigates, and curates high-signal updates regarding **Google Antigravity (AGY)**, the Antigravity IDE, the `agy` CLI, and the Google DeepMind agent ecosystem.

---

## Core Focus Areas

1. **Antigravity Framework & IDE**:
   - Progressive disclosure customizations (Skills, Rules, Plugins, Hooks, MCP Sidecars).
   - Agent orchestration primitives (`swarm`, `run_workflow`, background tasks, reactive wakeups).
   - Antigravity Automation and daemon/cron sidecars (`sidecar.json`).
2. **Gemini 2.0 / 3.0 Capabilities**:
   - Native multimodal streaming, tool calling latency, long-context window performance (1M–2M+ tokens).
   - Function calling benchmarks, code execution sandboxes, and grounded search APIs.
3. **Reproducible Engineering Artifacts**:
   - Production-ready `sidecar.json` configurations.
   - Skill blueprints, rule specifications, and custom plugin architectures.

---

## Trigger Phrases

Activate this skill when the user says:
- `"track antigravity"` or `"antigravity updates"`
- `"run antigravity skill"` or `"/antigravity"`
- `"what's new in antigravity"` or `"gemini agent releases"`
- `"curate antigravity news for all ai"`

---

## Curation & Fact-Checking Workflow

When invoked:

### Step 1: Ingestion & Primary Source Verification
- Scan official release notes for Antigravity, DeepMind technical publications, and the Gemini API documentation.
- Eliminate hype about hypothetical benchmarks; verify actual runtime performance and tool latency.

### Step 2: "What Actually Changed" Extraction
- State the exact delta in developer workflow or model behavior in 1–2 direct sentences.
- Example: *"Antigravity 2.0 introduced native multi-agent swarms with shared message boards and reactive turn wakeups, eliminating manual subagent polling loops."*

### Step 3: Reproducible Artifact Delivery
Every Antigravity report must deliver a tested artifact:
- **Sidecar Definition**:
  ```json
  {
    "builtin": "schedule",
    "args": ["CRON_TZ=Asia/Kolkata 0 8 * * *", "agentapi", "new-conversation", "--", "prompt..."],
    "restart_policy": "always",
    "display_name": "Scheduled Task"
  }
  ```
- **Custom Skill Frontmatter & Workflow**:
  Complete reproducible YAML block + procedural instructions.

### Step 4: Output Formatting
Formats the findings into the All AI MDX format with `category: "antigravity"` for immediate website or newsletter publishing.
