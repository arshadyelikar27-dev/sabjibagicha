import json
import re
import os

with open('scraped_site/parsed_content.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

output_md = []

for page_name, info in data.items():
    output_md.append(f"# PAGE: {page_name}\n")
    output_md.append(f"**Title**: {info.get('title')}\n")
    output_md.append(f"**Meta Description**: {info.get('meta_description')}\n")
    
    raw_html = info.get('raw_main', '')
    output_md.append("## Raw Clean HTML Content:\n")
    output_md.append("```html\n" + info.get('clean_html', '').strip() + "\n```\n\n")

with open('scraped_site/all_pages_detailed.md', 'w', encoding='utf-8') as f:
    f.write("\n".join(output_md))

print("Saved all pages detailed to scraped_site/all_pages_detailed.md")
