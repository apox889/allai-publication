---
name: allaiwebsite
description: Daily AI news curator and article generator for the All AI website. Discovers, verifies, and formats daily high-signal AI news, quiet releases, ecosystem updates (Claude, Antigravity, Codex), and viral tool audits (YouTube/Facebook reality checks), then automatically commits and pushes to GitHub to trigger Vercel deployment. Automatable via Antigravity Automation.
metadata:
  icon: newspaper
---

# All AI Website Skill (`allaiwebsite`)

This skill automates the daily discovery, verification, authoring, and git-publishing of articles for the **All AI** website. Every piece of content created strictly enforces the **10 Core Editorial Corrections (I.i – II.v)** and pushes directly to GitHub, triggering instant zero-config deployments on Vercel.

---

## Content Categories & Navigation Menu

1. **`news`**: Core industry breakthroughs and lab model releases.
2. **`quiet-releases`**: Overlooked open-source repos, unhyped arXiv papers with working code, and developer tools.
3. **`claude`**: Updates to Claude Code CLI, Claude 3.5/3.7 Sonnet/Opus, MCP servers, and Computer Use.
4. **`antigravity`**: Google DeepMind Antigravity, AGY CLI, agentic sidecars, and Gemini 2.0/3.0 developments.
5. **`codex`**: OpenAI Codex, Operator, reasoning models (o-series), Swarm orchestration, and developer APIs.
6. **`viral-audit`**: Fact-checking and reality checks on tools hyped on YouTube, Facebook, and TikTok (stripping affiliate fluff, calculating true credit burn rates, providing open-source alternatives).
7. **`reddit-hypes`**: Community pulse audits from r/LocalLLaMA, r/MachineLearning, and r/ClaudeAI, verifying tools trending on Reddit against reproducible developer benchmarks.
8. **`deep-dive`**: Comprehensive architectural teardowns and reproducible benchmarks.

---

## The 10 Core Editorial Corrections (Contract)

1. **[I.i] "What Actually Changed" Line**: Mandatory callout summarizing practical impact in 1–2 plain sentences. Zero marketing fluff.
2. **[I.ii] Curate "Quiet Releases"**: At least 30–50% of coverage must highlight overlooked open-source repos, unhyped papers, or practical developer tools.
3. **[I.iii] Amazon-Style "Sponsored" Tag**: Paid posts or affiliate entries must have `is_sponsored: true`, `sponsor_name`, and explicit disclosure. Editorial news defaults to `is_sponsored: false`.
4. **[I.iv] Reproducible Artifacts**: Every article must include actionable artifacts: copyable CLI commands (e.g. `ollama run ...`), direct GitHub repo links, Hugging Face weights, or runnable scripts.
5. **[I.v] Standalone Value**: Full-text articles with zero paywalls, zero account gates, and persistent support links (Buy Me a Coffee).
6. **[II.i] Public Correction Logs**: Articles maintain a structured `corrections` array for transparent, timestamped updates.
7. **[II.ii] Inverted Pyramid + Scannable Bullets**: Lead sentence with the core fact $\rightarrow$ "What Actually Changed" box $\rightarrow$ 3–5 high-density bullet points $\rightarrow$ concise body text (strictly capped at 300–450 words max).
8. **[II.iii] Prominent "Via / Original Reporting By" Credit**: Rendered in the first two sentences of the article body, directly linking to the primary source.
9. **[II.iv] Verifiable Masthead & Author Byline**: Traceable `author_slug` tied to editorial standards and AI usage disclosure.
10. **[II.v] No Account Walls**: Never ask users to sign up or log in to view content.

---

## Daily Content & Deployment Workflow (Option A: Direct Git)

When invoked (either manually or via daily scheduled automation):

### Step 1: Research & Signal Ingestion
Discover top AI updates from the last 24–48 hours across:
- **Quiet Releases**: Trending GitHub repos, unhyped arXiv papers with weights/code.
- **Platform Ecosystems**: Claude / Anthropic, DeepMind / Antigravity, OpenAI / Codex.
- **Viral Tools Audit**: Fact-check hyped YouTube/Facebook tools against the 4-point Reality Check.

Target: **3 to 5 curated articles per daily run**.

### Step 2: Extract & Verify Core Facts
- Identify primary source documentation or release notes.
- Write the punchy "What Actually Changed" summary.
- Extract 3–5 quantifiable takeaways (VRAM, latency, pricing, license).
- Formulate reproducible code snippets, Ollama commands, or repo links.

### Step 3: Write Article Files & Download Local Images
1. Download a custom, topic-tailored non-generic image to `public/images/news/<slug>.jpg` using `python scripts/fetch-article-image.py <URL> public/images/news/<slug>.jpg`.
2. Write each article to `src/content/news/<slug>.mdx` referencing `image: { url: "/images/news/<slug>.jpg", alt: "..." }`:

```yaml
---
title: "Mistral Releases Small-3 24B Under Apache 2.0"
slug: "mistral-small-3-24b-apache"
published_at: "2026-11-28T10:00:00Z"
updated_at: "2026-11-28T10:00:00Z"
author_slug: "editorial-team"
category: "quiet-releases" # Options: news | quiet-releases | claude | antigravity | codex | viral-audit | deep-dive

original_reporting:
  outlet_name: "Mistral AI Official Release Notes"
  url: "https://mistral.ai/news/..."
  credit_prefix: "Via"

what_actually_changed: "You can now run a GPT-4o-mini-class open-weights model locally on a single 24GB GPU with zero commercial licensing restrictions."

key_takeaways:
  - "24B parameter dense model; fits in 16GB VRAM when quantized to 4-bit."
  - "Achieves 81% on MMLU with 3x lower latency than previous 32B open models."
  - "Lacks native vision support; text and code only."

artifacts:
  - label: "Hugging Face Weights"
    type: "repo"
    url: "https://huggingface.co/..."
  - label: "Ollama Run Command"
    type: "snippet"
    code: "ollama run mistral-small:24b"

is_sponsored: false
sponsor_name: ""
sponsor_disclosure: ""
corrections: []
---

[Body adhering to Inverted Pyramid, beginning with primary attribution link within sentences 1-2]
```

### Step 4: Direct Git Push $\rightarrow$ Vercel Auto-Deployment
Once all articles for the day are written and validated:
1. Stage new files:
   ```bash
   git add src/content/news/
   ```
2. Commit with standard daily message:
   ```bash
   git commit -m "content: publish daily AI updates $(date +%Y-%m-%d)"
   ```
3. Push to GitHub:
   ```bash
   git push origin main
   ```
4. **Vercel automatically triggers a build** and publishes the live website in ~30 seconds.

---

## Antigravity Automation Setup (Scheduled Daily Run)

Sidecar config: `~/.gemini/config/sidecars/allai-daily-website/sidecar.json`
```json
{
  "builtin": "schedule",
  "args": [
    "CRON_TZ=Asia/Kolkata 0 8 * * *",
    "agentapi",
    "new-conversation",
    "--",
    "Run allaiwebsite skill to curate today's AI news and quiet releases, write MDX articles to src/content/news/, and git push to main to deploy on Vercel."
  ],
  "restart_policy": "always",
  "display_name": "All AI Daily Website Curator",
  "description": "Runs daily at 8:00 AM (Asia/Kolkata) to curate AI news, generate MDX articles, and push to GitHub to deploy on Vercel."
}
```
