import json
import re

with open('scraped_site/parsed_content.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for page_name, info in data.items():
    print("=" * 60)
    print(f"PAGE: {page_name}")
    print(f"TITLE: {info.get('title')}")
    print(f"META DESC: {info.get('meta_description')}")
    print("-" * 60)
    # clean HTML tags to see plain text structure
    clean_text = re.sub(r'<[^>]+>', '\n', info.get('clean_html', ''))
    clean_lines = [line.strip() for line in clean_text.split('\n') if line.strip()]
    print("\n".join(clean_lines[:100]))
    print(f"\n... Total clean lines: {len(clean_lines)}")
