import sys
import os
import urllib.request
import subprocess

def download_image(url, output_path):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    # Try gallery-dl first if it's a gallery or supported site
    try:
        res = subprocess.run(['gallery-dl', '-d', os.path.dirname(output_path), '-f', os.path.basename(output_path), url], capture_output=True, text=True, timeout=15)
        if res.returncode == 0 and os.path.exists(output_path):
            print(f"[gallery-dl success]: {output_path}")
            return True
    except Exception:
        pass

    # Direct stream fallback with standard user-agent
    try:
        headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=15) as r, open(output_path, 'wb') as f:
            f.write(r.read())
        print(f"[Downloaded via stream]: {output_path}")
        return True
    except Exception as e:
        print(f"[Download error]: {e}")
        return False

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Usage: python fetch-article-image.py <URL> <OUTPUT_PATH>")
        sys.exit(1)
    download_image(sys.argv[1], sys.argv[2])
