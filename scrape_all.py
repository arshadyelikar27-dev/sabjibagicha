import urllib.request
import urllib.parse
import re
import json
import ssl
import os
import sys

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

def fetch_url(url):
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, context=ctx, timeout=15) as resp:
        return resp.read()

pages = [
    'https://sabjibagicha.com/',
    'https://sabjibagicha.com/about-us/',
    'https://sabjibagicha.com/services/',
    'https://sabjibagicha.com/why-us/',
    'https://sabjibagicha.com/reviews/',
    'https://sabjibagicha.com/contact/'
]

os.makedirs('scraped_site/html', exist_ok=True)
os.makedirs('scraped_site/images', exist_ok=True)
os.makedirs('scraped_site/css', exist_ok=True)

all_images = set()
all_pages_data = {}

for url in pages:
    page_slug = url.replace('https://sabjibagicha.com', '').strip('/').replace('/', '_') or 'home'
    print(f"Fetching page: {url} -> {page_slug}")
    try:
        raw = fetch_url(url)
        html_str = raw.decode('utf-8', errors='ignore')
        with open(f'scraped_site/html/{page_slug}.html', 'w', encoding='utf-8') as f:
            f.write(html_str)
        all_pages_data[page_slug] = html_str

        # Find images in HTML
        imgs = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', html_str, re.I)
        imgs += re.findall(r'data-img=["\']([^"\']+)["\']', html_str, re.I)
        bg_imgs = re.findall(r'url\(["\']?(https?://[^"\'\)]+)["\']?\)', html_str, re.I)
        favs = re.findall(r'href=["\']([^"\']+\.(?:png|ico|jpg|svg))["\']', html_str, re.I)
        
        for img in imgs + bg_imgs + favs:
            if img.startswith('/'):
                img = 'https://sabjibagicha.com' + img
            if 'sabjibagicha.com' in img or 'simple-icons' in img or 'flaticon.com' in img:
                all_images.add(img)
    except Exception as e:
        print(f"Error fetching {url}: {e}")

# Also fetch style.css
try:
    css_url = 'https://sabjibagicha.com/wp-content/themes/SABJIBAGICHA/style.css'
    css_raw = fetch_url(css_url)
    css_str = css_raw.decode('utf-8', errors='ignore')
    with open('scraped_site/css/style.css', 'w', encoding='utf-8') as f:
        f.write(css_str)
    print("Fetched style.css")
    # check css for background images
    css_imgs = re.findall(r'url\(["\']?([^"\'\)]+)["\']?\)', css_str, re.I)
    for ci in css_imgs:
        if ci.startswith('images/'):
            ci = 'https://sabjibagicha.com/wp-content/themes/SABJIBAGICHA/' + ci
        elif ci.startswith('/'):
            ci = 'https://sabjibagicha.com' + ci
        if 'http' in ci:
            all_images.add(ci)
except Exception as e:
    print(f"Error fetching CSS: {e}")

print(f"\nDownloading {len(all_images)} images/assets...")
downloaded_images = {}
for img_url in sorted(all_images):
    filename = os.path.basename(urllib.parse.urlparse(img_url).path)
    if not filename:
        continue
    filepath = os.path.join('scraped_site/images', filename)
    print(f"Downloading {img_url} -> {filepath}")
    try:
        img_data = fetch_url(img_url)
        with open(filepath, 'wb') as f:
            f.write(img_data)
        downloaded_images[img_url] = filepath
    except Exception as e:
        print(f"Failed to download {img_url}: {e}")

with open('scraped_site/manifest.json', 'w', encoding='utf-8') as f:
    json.dump({
        'pages': list(all_pages_data.keys()),
        'images': list(all_images),
        'downloaded_count': len(downloaded_images)
    }, f, indent=2)

print("\nSUCCESS: All pages and assets scraped!")
