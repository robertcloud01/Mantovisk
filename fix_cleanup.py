import os
import re

def cleanup_html(file_path):
    print(f"Cleaning up {file_path}")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Remove old WhatsApp float by ID or specific comment
    content = re.sub(r'<!--\s*WhatsApp (Float|Button)\s*-->.*?</a>', '', content, flags=re.DOTALL | re.IGNORECASE)
    content = re.sub(r'<a[^>]*id="wa-float"[^>]*>.*?</a>', '', content, flags=re.DOTALL)
    
    # Remove old Back to Top by ID or specific comment
    content = re.sub(r'<!--\s*Back to [Tt]op\s*-->.*?(</a>|</button>)', '', content, flags=re.DOTALL | re.IGNORECASE)
    content = re.sub(r'<(a|button)[^>]*id="back-top"[^>]*>.*?(</\1>)', '', content, flags=re.DOTALL)
    
    # Clean up empty comments and trailing spaces near the end
    content = re.sub(r'<!--\s*WhatsApp Float\s*-->', '', content, flags=re.IGNORECASE)
    content = re.sub(r'<!--\s*Back to top\s*-->', '', content, flags=re.IGNORECASE)
    
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

def main():
    root_dir = r"C:\Users\rober\Desktop\montovisk"
    for root, dirs, files in os.walk(root_dir):
        for file in files:
            if file.endswith(".html"):
                cleanup_html(os.path.join(root, file))

if __name__ == "__main__":
    main()
