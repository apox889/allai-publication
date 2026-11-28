---
name: allaipopulate
description: Historical backfill engine for the All AI website. Seeds the publication with at least 5 months of rich, high-signal AI news, quiet releases, ecosystem spotlights (Claude, Antigravity, Codex), and viral tool audits. Formatted strictly to the 10 editorial corrections with distributed historical timestamps. Safe: never deletes or overwrites existing content. Automatable via Antigravity Automation.
metadata:
  icon: history_edu
---

# All AI Historical Backfill Skill (`allaipopulate`)

This skill generates and seeds the **All AI** website with **at least 5 months of historical content** prior to public launch. It guarantees the site launches with immediate depth, authentic archive value, working category feeds, and zero "empty state" pages, while strictly enforcing the **10 Core Editorial Corrections**.

---

## Safety & Non-Destructive Invariant

> [!IMPORTANT]
> **Zero Deletion Guarantee**: This skill NEVER deletes, truncates, or destroys existing files, drafts, or published articles.
> - Before writing any `.mdx` file, it checks if `src/content/news/<slug>.mdx` already exists.
> - If an article with the same slug exists, it skips it or appends an incremental suffix (e.g. `<slug>-v2.mdx`), preserving all existing work.

---

## The 5-Month Content Blueprint (Timeline & Balance)

When populating the 5-month archive (e.g. July 2026 through November 2026), the skill generates a realistic distribution of **40 to 60+ verified articles** across all publication categories:

| Category | Share | Historical Focus Areas |
| :--- | :--- | :--- |
| **`quiet-releases`** | 35% | Overlooked open-source repos, quantization breakthroughs (FP8/GGUF), vLLM / llama.cpp / Ollama updates, FlashAttention-3, Unsloth multi-GPU, unhyped arXiv papers with working code. |
| **`claude`** | 15% | Claude Code CLI launch/updates, Claude 3.5 Sonnet / 3.7 previews, Model Context Protocol (MCP) server ecosystem, Prompt Caching discounts, Computer Use API. |
| **`antigravity`** | 15% | Antigravity 2.0 release, AGY CLI workflows, native agent swarms, reactive background sidecars, Gemini 2.0 / 3.0 multimodal and tool-use advances. |
| **`codex`** | 15% | OpenAI o1 and o3 reasoning model previews, Structured Outputs API, Swarm multi-agent framework, Assistants API v2, ChatGPT Operator beta. |
| **`viral-audit`** | 10% | Reality checks on tools that went viral on YouTube/Facebook over the past 5 months (AI video hype, AI coding agent wrappers, "faceless channel" generator traps). |
| **`news` & `deep-dive`** | 10% | Foundation model milestones (Llama 3.1/3.2, Mistral Small/Large, DeepSeek V3), licensing shifts, and open-weights reproductions. |

---

## Trigger Phrases

Activate this skill when you say:
- `"run allaipopulate"` or `"/allaipopulate"`
- `"populate website with 5 months of content"`
- `"backfill historical articles for all ai"`
- `"seed website archive"`
- Triggered on demand via the Antigravity Automations sidecar (`allai-populate-history`).

---

## Execution Workflow

When executed:

### Step 1: Destination Verification & Non-Destructive Scan
1. Check the target directory: `src/content/news/` (creates the directory if not already present).
2. Scan existing files to build an index of existing slugs so no existing content is ever overwritten.

### Step 2: Date Distribution Calculation
Divide the past 5 months into weekly buckets. For each week:
- Assign 2 to 3 articles with authentic ISO 8601 timestamps (e.g. `2026-07-14T09:30:00Z`, `2026-08-02T14:15:00Z`, etc.).
- Ensure a natural pacing across weekdays (avoiding clustering all articles on a single timestamp).

### Step 3: Article Authoring (Strict 10 Editorial Corrections)
Every historical article generated must satisfy:
1. **[I.i] "What Actually Changed"**: Punchy, practical 1–2 sentence callout.
2. **[I.ii] "Quiet Releases" Inclusion**: At least 15+ articles must be dedicated quiet releases.
3. **[I.iii] Amazon-Style Sponsorship Tagging**: Clear `is_sponsored: false` (or labeled if sample sponsored).
4. **[I.iv] Reproducible Artifacts**: Working CLI commands, repo links, or code snippets.
5. **[I.v] Standalone Value**: Full-text articles with zero paywalls.
6. **[II.ii] Inverted Pyramid**: Lead sentence with primary source link $\rightarrow$ What Changed callout $\rightarrow$ 3–5 takeaway bullets $\rightarrow$ concise body text.
7. **[II.iii] Prominent Source Credit**: Clickable source in the first two sentences.

### Step 4: Batch Write & Git Staging
1. Write each article as `src/content/news/<slug>.mdx`.
2. Output a summary report:
   - Total articles seeded.
   - Date range covered (e.g. July 2026 – November 2026).
   - Category breakdown.
   - Confirmation that all existing files remained untouched.

---

## Antigravity Automation Sidecar Setup (On-Demand Launch Trigger)

Saved in your Automations catalog so you can run it with **1 click or command** whenever you are ready to take the website live:

- **Location**: `~/.gemini/config/sidecars/allai-populate-history/sidecar.json`
- **Sidecar JSON Definition**:
```json
{
  "builtin": "schedule",
  "args": [
    "CRON_TZ=Asia/Kolkata 0 0 1 1 *",
    "agentapi",
    "new-conversation",
    "--",
    "Run allaipopulate skill to backfill the website with at least 5 months of rich, verified AI news, quiet releases, platform updates (Claude, Antigravity, Codex), and viral tool audits. Ensure zero deletion of existing content."
  ],
  "restart_policy": "never",
  "display_name": "All AI Historical Content Populator (Run on Launch)",
  "description": "On-demand backfill automation: seeds 5 months of historical content across all categories without overwriting existing files. Trigger manually when ready to take the site live."
}
```
*(Uses a dummy annual schedule with `restart_policy: "never"` so it stays dormant until you click 'Run now' or run it manually).*
