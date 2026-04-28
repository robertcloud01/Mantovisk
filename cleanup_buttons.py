import os
import re

patterns = [
    r'<!-- WhatsApp Float -->[\s\S]*?<!-- Back to Top -->[\s\S]*?</button>',
    r'<a href="https://wa.me/.*?" class="whatsapp-float".*?</a>',
    r'<button id="back-top".*?</button>',
    r'<a id="wa-float".*?</a>'
]

def cleanup_file(path):
    print(f"Checking {path}...")
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    for p in patterns:
        content = re.sub(p, '', content, flags=re.DOTALL)
    
    if content != original:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f'  Cleaned up: {path}')

for root, dirs, files in os.walk('.'):
    for name in files:
        if name.endswith('.html'):
            cleanup_file(os.path.join(root, name))
