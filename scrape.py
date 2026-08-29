import urllib.request
import urllib.parse
import re
import json
import ssl
import os

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}

def fetch(url):
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, context=ctx) as response:
        return response.read().decode('utf-8', errors='ignore')

os.makedirs('scraped_data', exist_ok=True)
os.makedirs('scraped_data/images', exist_ok=True)

start_url = 'https://sabjibagicha.com/'
html = fetch(start_url)
with open('scraped_data/home.html', 'w', encoding='utf-8') as f:
    f.write(html)

print(f"Fetched homepage: {len(html)} bytes")

# Extract all links
links = set(re.findall(r'href=["\'](https?://sabjibagicha\.com[^"\']*|/[^"\'\s>]+)', html))
clean_links = set()
for l in links:
    if l.startswith('/'):
        l = 'https://sabjibagicha.com' + l
    # remove anchors and queries
    l_clean = l.split('#')[0].split('?')[0]
    if 'sabjibagicha.com' in l_clean and not any(l_clean.endswith(ext) for ext in ['.jpg', '.png', '.css', '.js', '.jpeg', '.webp']):
        clean_links.add(l_clean)

print("Found internal pages:")
for l in sorted(clean_links):
    print(" -", l)

# Crawl each page
pages_data = {}
all_images = set()

for page_url in sorted(clean_links):
    print(f"Fetching {page_url}...")
    try:
        page_html = fetch(page_url)
        page_name = page_url.replace('https://sabjibagicha.com', '').strip('/').replace('/', '_') or 'home'
        with open(f'scraped_data/{page_name}.html', 'w', encoding='utf-8') as f:
            f.write(page_html)
        pages_data[page_url] = page_html
        
        # Find images
        img_urls = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', page_html, re.I)
        srcset_urls = re.findall(r'srcset=["\']([^"\']+)["\']', page_html, re.I)
        bg_urls = re.findall(r'url\(["\']?(https?://[^"\'\)]+)["\']?\)', page_html, re.I)
        
        for u in img_urls + bg_urls:
            if u.startswith('/'):
                u = 'https://sabjibagicha.com' + u
            if 'sabjibagicha.com' in u:
                all_images.add(u)
                
        for s in srcset_urls:
            parts = s.split(',')
            for part in parts:
                p_url = part.strip().split(' ')[0]
                if p_url.startswith('/'):
                    p_url = 'https://sabjibagicha.com' + p_url
                if 'sabjibagicha.com' in p_url:
                    all_images.add(p_url)
    except Exception as e:
        print(f"Error fetching {page_url}: {e}")

print(f"\nTotal unique images found: {len(all_images)}")
with open('scraped_data/images_list.txt', 'w', encoding='utf-8') as f:
    for img in sorted(all_images):
        f.write(img + '\n')
        print("Image:", img)

print("Done initial discovery!")
