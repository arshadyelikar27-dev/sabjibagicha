import os
import re
import json
import urllib.request
import os
import re
import json
import urllib.request
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE
headers = {'User-Agent': 'Mozilla/5.0'}

def fetch_url(url):
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, context=ctx, timeout=15) as resp:
        return resp.read()

# Let's check all image links across all scraped html files
os.makedirs('scraped_site/images', exist_ok=True)
all_found_images = set()

html_files = [f for f in os.listdir('scraped_site/html') if f.endswith('.html')]
pages_content = {}

for hf in html_files:
    page_key = hf.replace('.html', '')
    with open(os.path.join('scraped_site/html', hf), 'r', encoding='utf-8') as f:
        html = f.read()
    
    # find images
    imgs = re.findall(r'src=["\']([^"\']+)["\']', html)
    imgs += re.findall(r'data-img=["\']([^"\']+)["\']', html)
    imgs += re.findall(r'href=["\']([^"\']+\.(?:png|ico|jpg|jpeg|svg|webp))["\']', html)
    imgs += re.findall(r'url\(["\']?([^"\'\)]+\.(?:png|ico|jpg|jpeg|svg|webp))["\']?\)', html)
    for img in imgs:
        if img.startswith('/'):
            img = 'https://sabjibagicha.com' + img
        if 'http' in img:
            all_found_images.add(img)

print("Found total images across all pages:", len(all_found_images))
for img_url in sorted(all_found_images):
    filename = os.path.basename(urllib.parse.urlparse(img_url).path)
    filepath = os.path.join('scraped_site/images', filename)
    if not os.path.exists(filepath):
        print(f"Downloading missing: {img_url} -> {filepath}")
        try:
            data = fetch_url(img_url)
            with open(filepath, 'wb') as f:
                f.write(data)
        except Exception as e:
            print(f"Failed {img_url}: {e}")

# Now let's extract the clean content from each HTML file (text, headings, paragraphs, lists, forms, reviews, etc.)
def extract_main_content(html):
    # Extract meta title & description
    title_match = re.search(r'<title>(.*?)</title>', html, re.I | re.S)
    title = title_match.group(1).strip() if title_match else ''
    
    desc_match = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']', html, re.I)
    desc = desc_match.group(1).strip() if desc_match else ''
    
    # Extract <main> content if present, or <body>
    main_match = re.search(r'<main[^>]*>(.*?)</main>', html, re.I | re.S)
    if main_match:
        body_content = main_match.group(1)
    else:
        body_match = re.search(r'<body[^>]*>(.*?)</body>', html, re.I | re.S)
        body_content = body_match.group(1) if body_match else html

    # remove scripts and styles
    clean = re.sub(r'<script[^>]*>.*?</script>', '', body_content, flags=re.I | re.S)
    clean = re.sub(r'<style[^>]*>.*?</style>', '', clean, flags=re.I | re.S)
    clean = re.sub(r'<!--.*?-->', '', clean, flags=re.I | re.S)
    
    return {
        'title': title,
        'meta_description': desc,
        'raw_main': body_content,
        'clean_html': clean
    }

for hf in html_files:
    page_key = hf.replace('.html', '')
    with open(os.path.join('scraped_site/html', hf), 'r', encoding='utf-8') as f:
        html = f.read()
    pages_content[page_key] = extract_main_content(html)

with open('scraped_site/parsed_content.json', 'w', encoding='utf-8') as f:
    json.dump(pages_content, f, indent=2)

print("Parsed and saved pages content to scraped_site/parsed_content.json")
