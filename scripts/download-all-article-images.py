import os
import re
import urllib.request
import time

content_dir = os.path.abspath('src/content/news')
output_dir = os.path.abspath('public/images/news')
os.makedirs(output_dir, exist_ok=True)

files = [f for f in os.listdir(content_dir) if f.endsWith('.mdx')] if hasattr(str, 'endsWith') else [f for f in os.listdir(content_dir) if f.endswith('.mdx')]

print(f"Processing {len(files)} articles...")

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
}

downloaded = 0
updated = 0

for file in files:
    file_path = os.path.join(content_dir, file)
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    slug = file.replace('.mdx', '')
    local_image_name = f"{slug}.jpg"
    local_image_path = os.path.join(output_dir, local_image_name)
    local_image_url = f"/images/news/{local_image_name}"

    # Extract current image URL
    img_match = re.search(r'image:\s*\n\s*url:\s*["\']([^"\']+)["\']', content)
    
    if img_match:
        remote_url = img_match.group(1)
        if not remote_url.startswith('/images/news/'):
            # Download file if not already on disk
            if not os.path.exists(local_image_path):
                try:
                    req = urllib.request.Request(remote_url, headers=headers)
                    with urllib.request.urlopen(req, timeout=15) as response, open(local_image_path, 'wb') as out_file:
                        out_file.write(response.read())
                    print(f"[Downloaded] {local_image_name}")
                    downloaded += 1
                    time.sleep(0.1)
                except Exception as e:
                    print(f"[Error downloading {remote_url}]: {e}")

            # Update markdown to use local URL
            new_content = re.sub(
                r'image:\s*\n\s*url:\s*["\'][^"\']+["\']',
                f'image:\n  url: "{local_image_url}"',
                content
            )
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            updated += 1
    else:
        # If no image block, fallback
        pass

print(f"\nDone! Downloaded {downloaded} images, updated {updated} article frontmatters to local paths.")
