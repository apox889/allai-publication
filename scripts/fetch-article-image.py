import sys
import subprocess

def main():
    if len(sys.argv) < 3:
        print("Usage: python fetch-article-image.py <TARGET_URL> <OUTPUT_PATH> [CATEGORY]")
        sys.exit(1)

    url = sys.argv[1]
    output = sys.argv[2]
    category = sys.argv[3] if len(sys.argv) > 3 else "news"

    cmd = [
        sys.executable,
        "scripts/extract_target_image.py",
        "--url", url,
        "--output", output,
        "--category", category,
    ]
    subprocess.run(cmd, check=True)

if __name__ == '__main__':
    main()
