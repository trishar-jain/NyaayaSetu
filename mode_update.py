import os
import re

css_file = r'web-platform/style.css'
with open(css_file, 'r', encoding='utf-8') as f:
    css_content = f.read()

# Add a dark mode variables definition and some dynamic variables
dark_mode_css = """
body.dark-mode {
    --bg-dark: #0A0F1A;
    --bg-panel: rgba(15, 23, 42, 0.85);
    --bg-panel-hover: rgba(30, 41, 59, 1);
    --primary: #D4AF37; /* Gold pops well on dark */
    --primary-hover: #F6E05E;
    --secondary: #1A365D; 
    --secondary-hover: #2B6CB0;
    --text-main: #F7FAFC;
    --text-muted: #A0AEC0;
    --success: #48BB78;
    --gold: #D4AF37;
    --danger: #F56565;
    --border: rgba(212, 175, 55, 0.25);
    --overlay-light: rgba(255, 255, 255, 0.08); /* Replaces the dark overlay from light mode */
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.5);
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -4px rgba(0, 0, 0, 0.5);
    --shadow-glow: 0 0 15px rgba(212, 175, 55, 0.2);
}
"""

if 'body.dark-mode {' not in css_content:
    # also we need to add --overlay-light to :root
    css_content = css_content.replace(
        '    --border: rgba(26, 54, 93, 0.15);',
        '    --border: rgba(26, 54, 93, 0.15);\n    --overlay-light: rgba(26, 54, 93, 0.05);'
    )
    
    # Replace some hardcoded #FFFFFF colors added earlier to use var(--bg-panel-hover)
    # The previous replacements changed backgrounds to #FFFFFF
    replace_map = {
        'background: #FFFFFF': 'background: var(--bg-panel-hover)',
        'background: rgba(255, 255, 255, 0.95)': 'background: var(--bg-panel)',
        'background: rgba(255, 255, 255, 0.85)': 'background: var(--bg-panel)',
        'rgba(26, 54, 93, 0.05)': 'var(--overlay-light)',
        'rgba(26,54,93,0.05)': 'var(--overlay-light)'
    }
    for old, new in replace_map.items():
        css_content = css_content.replace(old, new)
        
    css_content += "\n" + dark_mode_css

    # Modify logo style
    logo_style = """
.gavel-logo {
    width: 32px;
    height: 32px;
    fill: var(--primary);
    transform: rotate(15deg);
    transition: 0.3s;
}
.nav-brand:hover .gavel-logo {
    transform: rotate(-30deg); /* hitting animation */
}
#theme-btn {
    padding: 0.5rem;
    font-size: 1.2rem;
    margin-left: 1rem;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
}
"""
    css_content += "\n" + logo_style

with open(css_file, 'w', encoding='utf-8') as f:
    f.write(css_content)

html_file = r'web-platform/index.html'
with open(html_file, 'r', encoding='utf-8') as f:
    html_text = f.read()

# Replace gavel logo
svg_gavel = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="gavel-logo"><path d="M13.921 5.864 10.384 2.33a1 1 0 0 0-1.414 0L6.142 5.158a1 1 0 0 0 0 1.415l3.535 3.535-7.778 7.778a1 1 0 0 0 0 1.415l1.414 1.414a1 1 0 0 0 1.414 0l7.778-7.778 3.536 3.535a1 1 0 0 0 1.414 0l2.828-2.828a1 1 0 0 0 0-1.415l-3.535-3.535 2.121-2.121a1 1 0 0 0 0-1.415L15.335 5.864a1 1 0 0 0-1.414 0zM12.507 7.278l-1.414-1.414 1.414-1.414 1.414 1.414-1.414 1.414zm3.535 3.536l-1.414-1.414 1.414-1.414 1.414 1.414-1.414 1.414zM24 20v2H6v-2h18z"/></svg>"""

html_text = re.sub(
    r'<i class="ri-scales-3-line"></i>\s*NyaaySetu',
    svg_gavel + ' NyaaySetu',
    html_text
)

# Add theme switch button
if 'id="theme-btn"' not in html_text:
    theme_btn_html = r'<button onclick="toggleTheme()" class="btn btn-outline" id="theme-btn" title="Toggle Dark/Light Mode"><i class="ri-moon-line"></i></button>'
    html_text = html_text.replace(
        '<div class="nav-links">',
        f'<div class="nav-links">\n            {theme_btn_html}'
    )

with open(html_file, 'w', encoding='utf-8') as f:
    f.write(html_text)

js_file = r'web-platform/app.js'
with open(js_file, 'r', encoding='utf-8') as f:
    js_text = f.read()

toggle_js = """
// Theme Toggle Logic
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#theme-btn i');
    if (isDark) {
        icon.className = 'ri-sun-line';
        localStorage.setItem('nyaaysetu_theme', 'dark');
    } else {
        icon.className = 'ri-moon-line';
        localStorage.setItem('nyaaysetu_theme', 'light');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Initial Theme Load
    const savedTheme = localStorage.getItem('nyaaysetu_theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.body.classList.add('dark-mode');
        const icon = document.querySelector('#theme-btn i');
        if(icon) icon.className = 'ri-sun-line';
    }
});
"""
if 'function toggleTheme(' not in js_text:
    js_text += "\n" + toggle_js
    with open(js_file, 'w', encoding='utf-8') as f:
        f.write(js_text)

print("Finished!")
