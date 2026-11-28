---
name: allainewsletter
description: Weekly AI newsletter compiler and publisher for the All AI publication. Synthesizes the week's highest-signal AI news, unhyped quiet releases, platform updates (Claude, Antigravity, Codex), viral tool audits (YouTube/Facebook reality checks), and reproducible artifacts into a zero-fluff, scannable weekly email digest. Dispatches via Resend API or saves ready-to-broadcast issue. Automatable via Antigravity Automation.
metadata:
  icon: mail
---

# All AI Newsletter Skill (`allainewsletter`)

This skill compiles, formats, and publishes the **Weekly All AI Digest** newsletter. It aggregates the past 7 days of high-signal developments, highlighting unhyped quiet releases, tangible artifacts, platform breakdowns (Claude, Antigravity, Codex), and a dedicated **YouTube/Facebook Viral Tool Reality Check**, dispatched to your subscriber list via Resend / email API.

---

## Subscriber Architecture & Delivery (Option A)

- **Subscription Point**: Readers enter their email in the lightweight form on the Vercel website.
- **Backend API (`/api/subscribe`)**: Securely adds the email to your **Resend** Audience list (and optionally mirrors a backup row to Google Sheets).
- **Delivery Compliance**: Resend handles RFC 8058 one-click headers, SPF/DKIM authentication, and bounces automatically so your emails land in primary inboxes, not spam.
- **Weekly Dispatch**: This skill compiles the issue, saves the record to `content/newsletters/`, and can trigger the Resend Broadcast API directly.

---

## Weekly Newsletter Structure (Zero-Fluff Format)

1. **Issue Header & 1-Line Thesis**: Date, issue number, and verified AI disclosure.
2. **⚡ The Big Signal (Top 2–3 Stories)**: Inverted pyramid format with prominent source credits and bold "What Actually Changed" callouts.
3. **🎯 Ecosystem Spotlight (Claude · Antigravity · Codex)**: Rapid 1-bullet takeaways on developer tooling and model releases from Anthropic, Google DeepMind, and OpenAI.
4. **🤫 Quiet Releases of the Week**: 3–4 overlooked open-source repos, unhyped arXiv papers, or developer tools.
5. **🚩 Viral Tool Reality Check (YouTube & Facebook Hype Audit)**: 1–2 tools trending on social feeds broken down:
   - *The Viral Pitch*: What thumbnails / ads claimed.
   - *Under the Hood*: Wrapper vs. real foundation model.
   - *The Cost Trap*: True credit burn rates and hidden subscriptions.
   - *Free / Open Alternative*: The reproducible open-source replacement.
6. **🛠️ Reproducible Artifact of the Week**: Copyable command, Colab link, or prompt script.
7. **☕ Reader Support**: Non-intrusive Buy Me a Coffee link (zero paywalls).
8. **🔒 RFC 8058 One-Click Unsubscribe**: Direct token link (`{{{RESEND_UNSUBSCRIBE_URL}}}` or `/unsubscribe?token={{token}}`).

---

## Trigger Phrases

Activate this skill when the user says:
- `"run allainewsletter"` or `"/allainewsletter"`
- `"compile this week's newsletter"` or `"fetch newsletter content for the week"`
- `"generate weekly AI newsletter digest"`
- `"dispatch weekly allai newsletter"`
- Triggered automatically on a weekly schedule via Antigravity Automation (`sidecar.json`).

---

## Weekly Newsletter Generation & Dispatch Workflow

### Step 1: Aggregate the Week's Signal
1. Inspect the past 7 days of published articles from `src/content/news/` in your repository.
2. Select:
   - **The 3 Top Signal Stories**: Most impactful developments with verified benchmarks.
   - **3 to 4 Quiet Releases of the Week**: Open-source tools, fast inference, unhyped repos.
   - **1 Artifact of the Week**: A tested, runnable code snippet or CLI command.
   - **1 Viral Tool Reality Check**: Debunking or stress-testing a tool hyped on YouTube/Facebook.

### Step 2: Format the Newsletter Template
Generate the newsletter in Markdown/HTML (compatible with Resend, Buttondown, or web archive):

```markdown
# All AI Weekly — Issue #[Issue Number]
*Verified AI Signal. Zero Hype. | [Date]*

> **Editorial AI Disclosure:** Researched with agentic search, verified and fact-checked by human editors. No synthetic hallucinations or unverified marketing claims.

---

## ⚡ The Big Signal (Top Stories)

### 1. [Story Title]
**Original reporting by [Source Name](Source URL)**

> **What Actually Changed:** [1–2 sentences explaining practical, real-world impact].

- **Takeaway 1**: [Hard technical metric, VRAM delta, benchmark, or licensing term]
- **Takeaway 2**: [Practical architectural detail or performance comparison]
- **Takeaway 3**: [Limitation, missing feature, or real constraint]

---

## 🎯 Platform Roundups: Claude · Antigravity · Codex

- **Claude / Anthropic**: [One high-signal takeaway on Claude Code, Sonnet, or MCP server releases].
- **Antigravity / DeepMind**: [One high-signal takeaway on AGY CLI, agent sidecars, or Gemini 2.0/3.0].
- **Codex / OpenAI**: [One high-signal takeaway on o-series models, Operator, or developer API updates].

---

## 🤫 Quiet Releases of the Week
*Unhyped tools, open-source repositories, and practical research with working code.*

1. **[Tool/Repo Name](GitHub URL)**: [One-sentence explanation of what it does].
   - *License*: [e.g. MIT / Apache 2.0]
   - *Why it matters*: [Engineering benefit, e.g., saves 40% VRAM on FP8 inference].
2. **[Paper/Model Name](URL)**: [One-sentence summary].
   - *Weights/Code*: [Direct link]
   - *Key takeaway*: [Measurable improvement].

---

## 🚩 Viral Tool Reality Check (YouTube & Facebook Hype Audit)
*Auditing the AI tools blowing up your social media feeds this week.*

### [Hyped Tool Name] ([Website URL])
- **The Viral Pitch**: "[Quote claim: e.g., 'Replaces entire dev teams / Make $10k/mo faceless videos']"
- **Under the Hood**: [Reality: e.g., Thin wrapper calling Claude 3.5 Sonnet API with standard system prompts].
- **The Cost Trap**: [Reality: e.g., 5 free generations, then $29/mo with non-refundable billing and high credit consumption].
- **Free Reproducible Alternative**: [e.g., Use VS Code + Roo Code with open DeepSeek-Coder model for 1/10th the cost].

---

## 🛠️ Artifact of the Week
*Ready-to-run snippet, CLI command, or repository.*

**[Artifact Name / Tool]** — [Brief description]

```bash
# Run command / install snippet
[Runnable command, e.g. ollama run ... or pip install ...]
```
🔗 [Direct Artifact / Repository Link](URL)

---

## ☕ Support Independent Reporting
Enjoying All AI with zero paywalls and zero clickbait? You can support our independent reporting:
- ☕ **[Buy Me a Coffee](https://buymeacoffee.com/...)**
- 🌐 **[Read the Full Web Archive](https://allai.news/news)**
- 📜 **[View Masthead & Standards](https://allai.news/masthead)**

---

<small>
You received this email because you subscribed to All AI.
**[One-Click Unsubscribe]({{{RESEND_UNSUBSCRIBE_URL}}})** — No password, no survey, no account required.
</small>
```

### Step 3: Save & Dispatch
1. Save the compiled issue to `content/newsletters/issue-[number]-[YYYY-MM-DD].md`.
2. Commit and push to GitHub so the issue is archived on the website.
3. If Resend API key is configured (`RESEND_API_KEY`), triggers a broadcast via Resend API or presents the draft ready for 1-click broadcast in the Resend dashboard.

---

## Antigravity Automation Setup (Scheduled Weekly Run)

Sidecar location: `~/.gemini/config/sidecars/allai-weekly-newsletter/sidecar.json`
Runs every Monday at 9:00 AM (local time) to synthesize the week's stories, platform roundups, quiet releases, viral reality check, and artifacts into an email-ready digest.
