# All AI Architecture Plan: Automated Git-Backed Publication (Option A)

## 1. Product Vision & Operational Overview
The **All AI** publication is built as a zero-fluff, high-trust AI news website and weekly magazine digest. Designed around the **10 Core Editorial Corrections (I.i – II.v)**, it eliminates hype fatigue, hidden sponsorships, unverified summaries, and hostile UX.

Under **Option A (Direct Git-Backed)**:
- **Database**: GitHub repository (strict `.mdx` files with frontmatter schema in `src/content/news/`).
- **Hosting & CDN**: Vercel (zero configuration, instant 30-second edge deployments on git push).
- **Automation Engine**: Antigravity scheduled & on-demand sidecars (`sidecar.json`).
- **Newsletter Engine**: Resend API (compliant RFC 8058 one-click unsubscribe, high inbox deliverability, optional Google Sheets subscriber backup).
- **Historical Depth**: The **`allaipopulate`** skill seeds 5+ months of archive articles before launch with zero deletion risk.

```mermaid
flowchart TD
    subgraph Launch Seeding Flow
        L1[Trigger allaipopulate Skill on Launch] -->|Generates 5 Months of Backfill| L2[src/content/news/ 40-60+ MDX articles]
        L2 -->|git push to main| L3[Vercel: Instant Pre-Populated Site]
    end

    subgraph Daily Website Flow
        A1[Antigravity Automation: Daily 8:00 AM] --> A2[allaiwebsite Skill]
        A2 -->|Extracts Daily Signal & Formats| A3[Generates MDX in src/content/news/]
        A3 -->|git add & commit & push| A4[GitHub: main branch]
        A4 -->|Automatic Webhook| A5[Vercel Live Edge Deployment]
    end

    subgraph Subscriber & Weekly Newsletter Flow
        B1[Reader enters email on Vercel site] --> B2[/api/subscribe Serverless Endpoint]
        B2 -->|Adds Subscriber| B3[Resend Audience List]
        B2 -.->|Optional Backup Sync| B4[(Google Sheets: Subscriber Backup)]
        
        C1[Antigravity Automation: Monday 9:00 AM] --> C2[allainewsletter Skill]
        C2 -->|Synthesizes Weekly Signal| C3[content/newsletters/issue.md]
        C3 -->|Resend Broadcast API / Dashboard| B3
        B3 -->|Delivers Email with 1-Click Unsubscribe| D[Subscriber Inboxes]
    end
```

---

## 2. Non-Destructive Safety Guarantee

> [!IMPORTANT]
> **Zero File Deletion Policy**: 
> 1. Scaffolding the website will preserve all existing folders (`.agents/`), documentation (`ARCHITECTURE_PLAN.md`), and custom skills.
> 2. `allaipopulate` and `allaiwebsite` perform non-destructive writes: before writing any file to `src/content/news/<slug>.mdx`, they check if the file already exists to prevent accidental overwrites or loss of customized content.

---

## 3. The 10 Core Editorial Corrections (Feature Mapping Matrix)

| Index | Correction | Website Implementation (`allaiwebsite` / `allaipopulate`) | Newsletter Implementation (`allainewsletter`) |
| :--- | :--- | :--- | :--- |
| **I.i** | **"What Actually Changed"** | Mandatory metadata field; rendered as high-contrast callout box at top of article. | High-contrast 1-2 sentence callout under each featured headline. |
| **I.ii** | **Curate "Quiet Releases"** | Dedicated `/quiet-releases` tag; at least 30-50% coverage of repos/tools. | Curated weekly section: "Quiet Releases of the Week" (3-5 repos/papers). |
| **I.iii** | **Amazon-Style "Sponsored" Tag** | `is_sponsored: true` pill badge + disclosure. Default is false. | `[Sponsored]` badge with visible disclaimer. Zero disguised ads. |
| **I.iv** | **Reproducible Artifacts** | Code drawer with copyable CLI / Ollama / GitHub links. | "Artifact of the Week" runnable snippet or repo link. |
| **I.v** | **Standalone Value + Buy Me a Coffee** | 100% free full-text articles; non-intrusive Buy Me a Coffee widget. | Zero paywall teasers; clean coffee tip button in footer. |
| **II.i** | **Public Correction Logs** | Structured `corrections` array rendered as timestamped banner if edited. | Timestamped errata / correction log at top of issue if needed. |
| **II.ii** | **Inverted Pyramid + Scannable Bullets** | Lead sentence $\rightarrow$ What Changed $\rightarrow$ 3-5 bullets $\rightarrow$ concise body (300-450 words max). | Headline $\rightarrow$ What Changed $\rightarrow$ 3 bullets $\rightarrow$ 5-min total read time. |
| **II.iii** | **Prominent Source Credit** | Clickable `Via [Source]` or `Original reporting by` in first 2 sentences. | Prominent source attribution link opening each story. |
| **II.iv** | **Verifiable Masthead & Author Byline** | Linked `author_slug` to verified bio, editorial policy, and AI disclosure. | Transparent editor signature + AI fact-checking disclosure. |
| **II.v** | **One-Click Unsubscribe & No Walls** | Zero signup modals, popups, or account walls to read articles. | RFC 8058 one-click headers + instant `/unsubscribe?token=xyz` link. |

---

## 4. Website Taxonomy & Navigation Menu

```
[All AI]  Latest | Quiet Releases | Claude | Antigravity | Codex | Viral Audits | Masthead   [☕ Buy Me a Coffee] [Subscribe Free]
```

- **`/` (Latest)**: Inverted pyramid feed of all daily breakthroughs.
- **`/quiet-releases`**: Overlooked open-source repos, fast inference tools, unhyped papers.
- **`/claude`**: Anthropic, Claude Code CLI, and Model Context Protocol (MCP) servers.
- **`/antigravity`**: Google DeepMind AGY CLI, agent sidecars, and Gemini 2.0/3.0.
- **`/codex`**: OpenAI Codex, o-series reasoning models, ChatGPT Operator, and Swarm.
- **`/viral-audits`**: The "Reality Check" column auditing tools hyped on YouTube & Facebook.
- **`/masthead`**: Real author bylines, editorial standards, and transparent AI disclosure.

---

## 5. Skills Portfolio & Automation Setup

| Skill | Trigger Phrase | Responsibility |
| :--- | :--- | :--- |
| **`allaipopulate`** | `"run allaipopulate"` / Automations Dashboard | **Launch Backfill**: Seeds the site with 5+ months of historical articles across all categories without overwriting existing files. |
| **`allaiwebsite`** | `"run allaiwebsite"` / Scheduled Daily 8:00 AM | Discovers daily signal, writes MDX articles to `src/content/news/`, and pushes to GitHub to deploy on Vercel. |
| **`allainewsletter`** | `"run allainewsletter"` / Scheduled Mon 9:00 AM | Aggregates the week's stories, platform roundups, quiet releases, viral tool audit, and dispatches via Resend. |
| **`claude`** | `"track claude"` / `"/claude"` | Anthropic & Claude ecosystem tracker (Claude Code CLI, MCP, Sonnet/Opus). |
| **`antigravity`** | `"track antigravity"` / `"/antigravity"` | Google DeepMind agent ecosystem tracker (AGY CLI, sidecars, Gemini). |
| **`codex`** | `"track codex"` / `"/codex"` | OpenAI Codex, o-series reasoning models, Operator, and Swarm tracker. |
| **`viral-tool-audit`** | `"audit tool [name]"` / `"/viral-tool-audit"` | Hype buster for tools trending on YouTube & Facebook (wrapper audit, cost trap, free alternative). |

### Antigravity Sidecar Configurations
1. **Launch Backfill (On-Demand)**: `~/.gemini/config/sidecars/allai-populate-history/sidecar.json`
   - Dormant until you trigger it in the Automations tab or via chat when ready to take the website live.
2. **Daily Website Curator**: `~/.gemini/config/sidecars/allai-daily-website/sidecar.json` (`CRON_TZ=Asia/Kolkata 0 8 * * *`)
3. **Weekly Newsletter Compiler**: `~/.gemini/config/sidecars/allai-weekly-newsletter/sidecar.json` (`CRON_TZ=Asia/Kolkata 0 9 * * 1`)
