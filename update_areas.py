import os

directory = r'C:\Users\rober\Desktop\montovisk\areas'
files = [f for f in os.listdir(directory) if f.endswith('.html')]

for filename in files:
    path = os.path.join(directory, filename)
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Remove style="--area-icon:'...'" from area-hero section
    # Use regex to be safe or simple replacement if pattern is consistent
    import re
    content = re.sub(r'<section class="area-hero" style="--area-icon:\'[^\']+\'">', '<section class="area-hero">', content)
    
    # 2. Fix footer brand-icon width/height if present
    content = content.replace('<div class="brand-icon" style="width:36px;height:36px">', '<div class="brand-icon">')
    
    # 3. Fix back-to-top button
    content = content.replace('<button id="back-top">↑</button>', '<button id="back-top"><i data-lucide="arrow-up"></i></button>')
    
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Updated {filename}")
