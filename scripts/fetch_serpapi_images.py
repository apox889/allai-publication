import os
import glob
import re
import json
import urllib.request
import urllib.parse
import ssl
import time
import shutil

ssl_context = ssl.create_default_context()
ssl_context.check_hostname = False
ssl_context.verify_mode = ssl.CERT_NONE

GENERIC_FALLBACKS = {
    'quiet-releases': 'public/images/news/vllm-chunked-prefill-fp8-kv-cache.jpg',
    'claude': 'public/images/news/claude-code-cli-terminal-agent.jpg',
    'antigravity': 'public/images/news/antigravity-2-agentic-ide-launch.jpg',
    'codex': 'public/images/news/openai-o1-preview-reasoning-launch.jpg',
    'viral-audit': 'public/images/news/audit-bolt-new-ai-web-builder.jpg',
    'reddit-hypes': 'public/images/news/audit-cursor-vs-windsurf-cascade.jpg',
    'skills': 'public/images/news/github-trending-agent-skills-directory.jpg',
    'news': 'public/images/news/meta-llama-3-1-405b-open-weights.jpg',
}

def get_api_key():
    if os.environ.get("SERPAPI_API_KEY"):
        return os.environ.get("SERPAPI_API_KEY")
    for env_file in [".env", ".env.local"]:
        if os.path.exists(env_file):
            with open(env_file, "r", encoding="utf-8") as f:
                for line in f:
                    if line.startswith("SERPAPI_API_KEY="):
                        return line.strip().split("=", 1)[1].strip()
    return None

def clean_query(title):
    title = re.sub(r'^(Audit:\s*|Quiet Release:\s*|Release:\s*)', '', title)
    title = title.replace(":", " ")
    words = title.split()
    return " ".join(words[:5])

def download_image(url, out_path):
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
    }
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=12, context=ssl_context) as resp:
            data = resp.read()
            if len(data) < 2000:
                return False
            with open(out_path, "wb") as f:
                f.write(data)
            return True
    except Exception:
        return False

def apply_generic_fallback(slug, category, out_path):
    """Fallback: copy a local clean generic image for this article only."""
    fallback = GENERIC_FALLBACKS.get(category, GENERIC_FALLBACKS['news'])
    if os.path.exists(fallback) and fallback != out_path:
        shutil.copyfile(fallback, out_path)
        print(f"  [Fallback Applied]: Copied generic fallback {fallback} for {slug}")
        return True
    return False

def fetch_for_article(article_path, api_key):
    with open(article_path, "r", encoding="utf-8") as f:
        content = f.read()

    slug = os.path.splitext(os.path.basename(article_path))[0]
    out_file = f"public/images/news/{slug}.jpg"

    # If an image already exists and is not empty, skip re-fetching
    if os.path.exists(out_file) and os.path.getsize(out_file) > 2000:
        return f"/images/news/{slug}.jpg"

    title_match = re.search(r'title:\s*\"([^\"]+)\"', content)
    cat_match = re.search(r'category:\s*\"([^\"]+)\"', content)
    category = cat_match.group(1) if cat_match else "news"
    if not title_match:
        apply_generic_fallback(slug, category, out_file)
        return None

    title = title_match.group(1)
    query = clean_query(title)
    print(f"\nProcessing [{slug}]: query='{query}' (single try)")

    success = False
    if api_key:
        encoded_query = urllib.parse.quote_plus(query)
        api_url = f"https://serpapi.com/search.json?engine=google_images&q={encoded_query}&api_key={api_key}&gl=us&hl=en"

        try:
            req = urllib.request.Request(api_url, headers={'User-Agent': 'AllAI-Publication/1.0'})
            with urllib.request.urlopen(req, timeout=12, context=ssl_context) as resp:
                data = json.loads(resp.read().decode('utf-8'))
            images_results = data.get("images_results", [])
            # Try only the first candidate
            if images_results:
                cand = images_results[0]
                orig_url = cand.get("original")
                thumb_url = cand.get("thumbnail")
                if orig_url and download_image(orig_url, out_file):
                    print(f"  -> Successfully downloaded SerpApi image for {slug}")
                    success = True
                elif thumb_url and download_image(thumb_url, out_file):
                    print(f"  -> Successfully downloaded SerpApi thumbnail for {slug}")
                    success = True
        except Exception as e:
            print(f"  [SerpApi attempt failed]: {e}")

    # Rule: If SerpApi image not found, immediately use generic fallback for this article only
    if not success:
        apply_generic_fallback(slug, category, out_file)

    # Ensure frontmatter is updated
    new_image_path = f"/images/news/{slug}.jpg"
    updated_content = re.sub(
        r'image:\s*\"[^\"]*\"',
        f'image: "{new_image_path}"',
        content
    )
    with open(article_path, "w", encoding="utf-8") as f:
        f.write(updated_content)

    return new_image_path

def main():
    api_key = get_api_key()
    articles = sorted(glob.glob("src/content/news/*.mdx"))
    print(f"Ensuring images for {len(articles)} articles (single-try SerpApi, generic fallback)...")

    for a in articles:
        fetch_for_article(a, api_key)
        time.sleep(0.1)

    print(f"\nDone! All articles now have images assigned.")

if __name__ == "__main__":
    main()
