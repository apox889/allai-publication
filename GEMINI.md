# All AI Publication Commands & Operational Rules

Whenever the user triggers any of the following 6 slash commands, execute the designated procedure immediately and thoroughly.

---

## 1. `/sponserapp <tool or app name>`
**Goal:** Publish a sponsored article for a tool or app, strictly adhering to the 10 Core Editorial Corrections.

**Procedure:**
1. **Fact Gathering & Audit**:
   - Identify the tool/app's primary capability, pricing, and architecture.
   - Formulate the mandatory **"What Actually Changed"** line (honest, non-hyped practical utility).
   - Extract at least one reproducible artifact (run command, GitHub repo link, or code snippet).
   - Extract 3–5 dense takeaway bullets.
2. **Strict Schema Formatting**:
   - Create `src/content/news/sponsored-<slug>.mdx`.
   - Set frontmatter:
     ```yaml
     title: "<Tool Name>: <Objective Technical Headline>"
     published_at: <ISO-8601 Now>
     author_slug: "editorial-team"
     category: "news" # or skills / quiet-releases
     original_reporting:
       outlet_name: "<Tool Name> Official"
       url: "<Tool URL>"
       credit_prefix: "Tested by All AI in partnership with"
     what_actually_changed: "<Honest 1-2 sentence real-world delta>"
     key_takeaways:
       - "<Data point 1>"
       - "<Data point 2>"
       - "<Data point 3>"
     artifacts:
       - label: "<Artifact Label>"
         type: "command" # or repo / link
         code: "<code or command>"
     is_sponsored: true
     sponsor_name: "<Tool Name>"
     sponsor_disclosure: "Sponsored partner feature. All benchmarks and artifacts verified by All AI."
     corrections: []
     ```
3. **Deploy**:
   - Run `git add src/content/news/sponsored-<slug>.mdx`.
   - Commit: `git commit -m "content: publish sponsored feature for <tool>"`.
   - Push: `git push origin main` to deploy automatically to Vercel.
   - Report the live URL to the user.

---

## 2. `/adsapp <ad link>`
**Goal:** Publish or update the banner ad on the website with zero layout shift (CLS: 0.00).

**Procedure:**
1. If the user provides extra details (sponsor name, headline, image), parse them. If only `<ad link>` is given, extract domain as sponsor name.
2. Update `src/data/active-ad.json`:
   ```bash
   node scripts/manage-ad.js --link "<ad link>" --sponsor "<Sponsor Name>" --headline "<Headline>"
   ```
3. Run `git add src/data/active-ad.json`.
4. Commit: `git commit -m "ads: update active banner ad"`.
5. Push: `git push origin main`.
6. Confirm the ad is updated and will reflect on Vercel in 30 seconds.

---

## 3. `/runupdateapp`
**Goal:** Run daily content curation and update the website.

**Procedure:**
1. Run the `allaiwebsite` skill workflow:
   - Discover the day's high-signal AI news, quiet releases, ecosystem updates (Claude, Antigravity, Codex), viral tool audits, and trending Reddit hypes (`scripts/fetch_reddit_hypes.py`).
   - Extract authentic images via single-try SerpApi Google Images (`scripts/extract_target_image.py`), falling back to clean local generic images if not found.
   - Verify primary sources and filter out hype.
   - Write 3–5 new `.mdx` articles in `src/content/news/`.
2. Stage and commit:
   ```bash
   git add src/content/news/
   git commit -m "content: update daily AI signal $(date +%Y-%m-%d)"
   git push origin main
   ```
3. Output a summary table of newly published stories and their categories.

---

## 4. `/newsletterapp`
**Goal:** Compile and send/prepare the weekly newsletter digest for subscribers.

**Procedure:**
1. Run the `allainewsletter` skill workflow:
   - Scan the past 7 days of articles from `src/content/news/`.
   - Synthesize top 3 signal stories, platform roundups (Claude, Antigravity, Codex), quiet releases, viral tool reality check, and artifact of the week.
   - Include RFC 8058 one-click unsubscribe token link.
   - Save formatted issue to `content/newsletters/issue-<date>.md`.
2. If `RESEND_API_KEY` is present in the environment, trigger the broadcast to subscribers. If not yet configured, output the issue ready for broadcast and explain how to add the key.
3. Commit the newsletter issue to git:
   ```bash
   git add content/newsletters/
   git commit -m "newsletter: publish weekly issue $(date +%Y-%m-%d)"
   git push origin main
   ```

---

## 5. `/newslettersubscriberapp`
**Goal:** Fetch and display all active newsletter subscribers.

**Procedure:**
1. Execute `node scripts/get-subscribers.js`.
2. If Resend credentials are present, format all subscribers into a clean Markdown table with Email, Join Date, and Status.
3. If Resend credentials are not set, inform the user clearly and show how to add `RESEND_API_KEY` and `RESEND_AUDIENCE_ID` in Vercel or local environment.

---

## 6. `/editorsarticle <article text, topic, or draft>`
**Goal:** Publish an official Editor's Column / Personal Editorial article to the website, authored directly by the Editor-in-Chief.

**Procedure:**
1. **Editorial Synthesis**:
   - Parse the user's provided article content, topic, draft notes, or link.
   - Formulate a compelling, non-hyped technical headline.
   - Formulate the mandatory **"What Actually Changed"** callout (practical real-world delta).
   - Extract 3–5 dense takeaway bullets.
   - Extract or verify actionable artifacts (run command, GitHub repo, or code snippet).
2. **Strict Schema Formatting**:
   - Create `src/content/news/editor-<slug>.mdx`.
   - Set frontmatter:
     ```yaml
     title: "<Editor's Headline>"
     published_at: <ISO-8601 Now>
     author_slug: "editor-in-chief"
     category: "deep-dive" # or news / skills / quiet-releases / reddit-hypes
     original_reporting:
       outlet_name: "All AI Editorial Desk"
       url: "https://allai.news/masthead"
       credit_prefix: "Exclusive editorial analysis by"
     what_actually_changed: "<Practical, high-signal summary>"
     key_takeaways:
       - "<Key point 1>"
       - "<Key point 2>"
       - "<Key point 3>"
     artifacts:
       - label: "<Artifact Label>"
         type: "command" # or repo / link / snippet
         code: "<command or snippet>"
     image: "/images/news/editor-<slug>.jpg"
     is_sponsored: false
     corrections: []
     ```
   - Write full-text editorial body preserving the editor's voice, insights, and analysis while strictly adhering to the 10 Core Editorial Corrections.
3. **Image Acquisition**:
   - Fetch authentic topic image via single-try SerpApi Google Images:
     ```bash
     python scripts/extract_target_image.py --query "<Headline>" --output "public/images/news/editor-<slug>.jpg" --category "deep-dive"
     ```
   - If image is not found or times out, immediately fall back to the clean category generic image for this article only.
4. **Deploy**:
   - Stage: `git add src/content/news/editor-<slug>.mdx public/images/news/editor-<slug>.jpg`
   - Commit: `git commit -m "editorial: publish editor column - <slug>"`
   - Push: `git push origin main` to deploy automatically to Vercel.
   - Report the live URL to the user.

