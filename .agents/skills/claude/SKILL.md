---
name: claude
description: Specialized tracker and technical curator for the Anthropic & Claude ecosystem (Claude Code CLI, Claude Sonnet/Opus, MCP servers, Computer Use, and prompt artifacts). Filters out corporate hype and extracts reproducible configs and verifiable benchmarks.
metadata:
  icon: terminal
---

# Claude Ecosystem Skill (`claude`)

This skill tracks, investigates, and curates high-signal updates from Anthropic and the **Claude** ecosystem. It strips marketing hype from announcements and delivers reproducible configurations, Model Context Protocol (MCP) implementations, and hard technical metrics.

---

## Core Focus Areas

1. **Claude Code CLI & Agent Tooling**:
   - Updates to Anthropic's agentic coding tools, architecture conventions, and terminal workflows.
   - MCP (Model Context Protocol) server integrations, tooling protocols, and agent permissions.
2. **Model Weight & Architecture Changes**:
   - Claude 3.5 / 3.7 Sonnet, Opus, and Haiku releases.
   - Context caching mechanisms, prompt caching pricing, latency deltas, and token rate limits.
3. **Computer Use & API Capabilities**:
   - Screen-action models, coordinate mapping accuracy, vision latency, and safety boundaries.
4. **Reproducible Artifacts**:
   - Claude prompt templates, system instructions, MCP JSON configs, and shell automation scripts.

---

## Trigger Phrases

Activate this skill when the user says:
- `"track claude"` or `"fetch claude updates"`
- `"run claude skill"` or `"/claude"`
- `"what changed in claude"` or `"claude code release"`
- `"curate claude news for all ai"`

---

## Curation & Fact-Checking Workflow

When invoked:

### Step 1: Ingestion & Primary Source Verification
- Check official Anthropic release logs, GitHub repositories (`anthropics/claude-code`, `modelcontextprotocol`), and engineering blog posts.
- Discard secondary influencer claims unless cross-referenced with official API documentation or reproduction code.

### Step 2: "What Actually Changed" Extraction
- State the exact delta in capability, cost, latency, or context window in 1–2 plain sentences.
- Example: *"Anthropic enabled 80% prompt caching discounts across all Claude 3.5 Sonnet API endpoints, reducing cost from $3.00/MTok to $0.30/MTok for cached input tokens."*

### Step 3: Reproducible Artifact Delivery
Every Claude report or article must include at least one tested artifact:
- **MCP Configuration Snippet**:
  ```json
  {
    "mcpServers": {
      "github": {
        "command": "npx",
        "args": ["-y", "@modelcontextprotocol/server-github"],
        "env": {
          "GITHUB_PERSONAL_ACCESS_TOKEN": "<TOKEN>"
        }
      }
    }
  }
  ```
- **CLI Command or Prompt Structure**:
  ```bash
  claude --model claude-3-5-sonnet-latest --dangerously-skip-permissions
  ```

### Step 4: Output Formatting
Formats the findings into the All AI MDX format with `category: "claude"` ready to be dropped into `src/content/news/` or the weekly newsletter section.
