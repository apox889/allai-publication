---
name: extract-target-image
description: Extracts and downloads authentic preview/hero images directly from an article's target link (via og:image, twitter:image, GitHub social cards) or automatically searches Google Images via SerpApi for authentic screenshots and product graphics. Saves directly to local git storage.
metadata:
  icon: image
---

# Extract Target Image Skill (`extract-target-image`)

This skill extracts the authentic preview, banner, or OpenGraph hero image directly from any article's primary source URL (GitHub repo, blog post, research paper, or product documentation). When direct meta tags are unavailable, it automatically queries Google Images via SerpApi to download authentic technical diagrams, architecture charts, and tool screenshots.

---

## Capabilities

1. **Open Graph & Twitter Meta Extraction**: Parses `og:image`, `og:image:secure_url`, `twitter:image`, and schema markup.
2. **GitHub Repository Specialization**: Automatically constructs and downloads the official high-resolution social preview banner for any GitHub repository (`https://opengraph.githubassets.com/1/{owner}/{repo}`).
3. **SerpApi Google Images Discovery**: If direct meta tags are blocked or missing, queries SerpApi Google Images with the article title/topic to download real architecture diagrams, benchmark charts, and official UI screenshots.
4. **Local Git Persistence**: Saves images directly to `public/images/news/<slug>.jpg` so that images are committed to GitHub and served with zero CLS from the Vercel edge.
5. **Clean Category Fallback**: Safety fallback to category banner if all extraction layers are unavailable.

---

## Execution Command

Run the extraction script directly:
```bash
python scripts/extract_target_image.py --url "<TARGET_URL>" --query "<TOPIC_TITLE>" --output "public/images/news/<slug>.jpg" --category "<CATEGORY>"
```
