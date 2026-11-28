---
name: extract-target-image
description: Extracts and downloads authentic preview/hero images directly from an article's target link (via og:image, twitter:image, GitHub social cards, or article figure tags). Falls back to a clean procedural generic image if no image is available. Saves directly to local git storage.
metadata:
  icon: image
---

# Extract Target Image Skill (`extract-target-image`)

This skill extracts the authentic preview, banner, or OpenGraph hero image directly from any article's primary source URL (GitHub repo, blog post, research paper, or product documentation). If no image exists on the target site, it automatically assigns a clean, non-generic local fallback graphic.

---

## Capabilities

1. **Open Graph & Twitter Meta Extraction**: Parses `og:image`, `og:image:secure_url`, `twitter:image`, and schema markup.
2. **GitHub Repository Specialization**: Automatically constructs and downloads the official high-resolution social preview banner for any GitHub repository (`https://opengraph.githubassets.com/1/{owner}/{repo}`).
3. **HTML Fallback**: Scans `<article>` and `<main>` figure tags for high-resolution illustrations if meta tags are absent.
4. **Local Git Persistence**: Saves images directly to `public/images/news/<slug>.jpg` so that images are committed to GitHub and served with zero CLS from the Vercel edge.
5. **Clean Generic Fallback**: If a target link has no image or blocks scrapers, seamlessly applies a category-specific fallback image.

---

## Trigger Phrases

Activate this skill when:
- `"extract image from <URL>"`
- `"fetch target image for <slug>"`
- Invoked automatically by `allaiwebsite`, `/runupdateapp`, and `/sponserapp`.

---

## Execution Command

Run the extraction script directly:
```bash
python scripts/extract_target_image.py --url "<TARGET_URL>" --output "public/images/news/<slug>.jpg" --category "<CATEGORY>"
```
