import os
import sys
import re
import argparse
import urllib.request
import urllib.parse
import html.parser
import shutil
import ssl

# Create SSL context that tolerates Windows cert store quirks
ssl_context = ssl.create_default_context()
ssl_context.check_hostname = False
ssl_context.verify_mode = ssl.CERT_NONE

class MetaImageParser(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.image_url = None
        self.article_images = []

    def handle_starttag(self, tag, attrs):
        attrs_dict = {k.lower(): v for k, v in attrs if v is not None}
        tag_lower = tag.lower()

        if tag_lower == 'meta':
            prop = attrs_dict.get('property', '').lower()
            name = attrs_dict.get('name', '').lower()
            content = attrs_dict.get('content')

            if content and not self.image_url:
                if prop in ['og:image', 'og:image:url', 'og:image:secure_url']:
                    self.image_url = content
                elif name in ['twitter:image', 'twitter:image:src', 'image']:
                    self.image_url = content
                elif attrs_dict.get('itemprop') == 'image':
                    self.image_url = content

        elif tag_lower == 'img':
            src = attrs_dict.get('src')
            if src and not src.startswith('data:'):
                width = attrs_dict.get('width', '')
                height = attrs_dict.get('height', '')
                if not (width == '1' or height == '1'):
                    self.article_images.append(src)

def get_github_og_image(url):
    """Generates official GitHub social preview card if target is a GitHub repo."""
    match = re.match(r'https?://github\.com/([^/]+)/([^/#?]+)', url)
    if match:
        owner, repo = match.group(1), match.group(2)
        if owner not in ['topics', 'trending', 'features', 'pricing', 'settings']:
            return f"https://opengraph.githubassets.com/1/{owner}/{repo}"
    return None

def extract_image_url(target_url):
    """Scrapes target_url to discover the primary preview or article image."""
    gh_image = get_github_og_image(target_url)
    if gh_image:
        return gh_image

    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    }

    req = urllib.request.Request(target_url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=12, context=ssl_context) as response:
            content_type = response.info().get_content_type()
            if content_type.startswith('image/'):
                return target_url

            if content_type not in ['text/html', 'application/xhtml+xml', 'application/xml']:
                return None

            html_text = response.read().decode('utf-8', errors='ignore')
            parser = MetaImageParser()
            parser.feed(html_text)

            candidate = parser.image_url
            if not candidate and parser.article_images:
                candidate = parser.article_images[0]

            if candidate:
                return urllib.parse.urljoin(target_url, candidate)
    except Exception as e:
        print(f"[Warning: Scrape error on {target_url}]: {e}", file=sys.stderr)

    return None

def download_file(image_url, output_path):
    """Downloads an image URL into output_path."""
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    }
    req = urllib.request.Request(image_url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15, context=ssl_context) as resp, open(output_path, 'wb') as f:
            f.write(resp.read())
        
        if os.path.exists(output_path) and os.path.getsize(output_path) > 1500:
            return True
    except Exception as e:
        print(f"[Warning: Download error on {image_url}]: {e}", file=sys.stderr)

    if os.path.exists(output_path):
        os.remove(output_path)
    return False

def use_generic_fallback(output_path, category='news'):
    """Copies a high-quality local generic image if no image was available on target."""
    generic_bank = {
        'quiet-releases': 'public/images/news/vllm-chunked-prefill-fp8-kv-cache.jpg',
        'claude': 'public/images/news/claude-code-cli-terminal-agent.jpg',
        'antigravity': 'public/images/news/antigravity-2-agentic-ide-launch.jpg',
        'codex': 'public/images/news/openai-o1-preview-reasoning-launch.jpg',
        'viral-audit': 'public/images/news/audit-bolt-new-ai-web-builder.jpg',
        'skills': 'public/images/news/github-trending-agent-skills-directory.jpg',
        'news': 'public/images/news/meta-llama-3-1-405b-open-weights.jpg',
    }

    fallback_source = generic_bank.get(category, generic_bank['news'])
    if os.path.exists(fallback_source):
        shutil.copyfile(fallback_source, output_path)
        print(f"[Fallback Applied]: Used generic image from {fallback_source}")
        return True
    return False

def main():
    parser = argparse.ArgumentParser(description="Extract and save image from an article's target link.")
    parser.add_argument("--url", required=True, help="Target link of the article or repo.")
    parser.add_argument("--output", required=True, help="Destination local file path.")
    parser.add_argument("--category", default="news", help="Category for fallback image.")

    args = parser.parse_args()

    os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)

    print(f"Scanning target link: {args.url}")
    image_url = extract_image_url(args.url)

    success = False
    if image_url:
        print(f"Discovered target image: {image_url}")
        success = download_file(image_url, args.output)
        if success:
            print(f"[Success]: Saved target image to {args.output}")

    if not success:
        print(f"No direct image available on target link. Applying generic fallback...")
        use_generic_fallback(args.output, args.category)

if __name__ == '__main__':
    main()
