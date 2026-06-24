import os
import re

html_file = r'web-platform/index.html'
with open(html_file, 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('NayaSetu', 'NyaaySetu')
text = text.replace('nayasetu', 'nyaaysetu')

hero_html = """
                <div class="hero-graphics">
                    <div class="animated-ring ring-1"></div>
                    <div class="animated-ring ring-2"></div>
                    <div class="glass-card g-card-1">
                        <i class="ri-shield-check-fill text-green"></i> <span>10k+ Verified Lawyers</span>
                    </div>
                    <div class="glass-card g-card-2">
                        <i class="ri-robot-2-line text-blue"></i> <span>AI Case Analysis</span>
                    </div>
                    <div class="glass-card g-card-3">
                        <i class="ri-scales-3-line text-gold"></i> <span>Justice Delivered</span>
                    </div>
                </div>
"""

# Replace the old hero graphics
text = re.sub(
    r'<div class="hero-graphics">.*?</div>\s*</div>',
    hero_html.strip() + '\n            </div>',
    text,
    flags=re.DOTALL
)

with open(html_file, 'w', encoding='utf-8') as f:
    f.write(text)

css_file = r'web-platform/style.css'
with open(css_file, 'r', encoding='utf-8') as f:
    css_text = f.read()

# Add cursors to * and clickable elements
cursor_addition = """
/* Custom Cursors */
* {
    cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="%231A365D" stroke="%23D4AF37" stroke-width="1.5" d="M4 2l6.5 19 2.5-8.5L21.5 10z"/></svg>'), auto !important;
}

a, button, .btn, label, select, input[type="file"], .close-modal, .tab-btn {
    cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="%23D4AF37" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="%231A365D"/></svg>') 12 12, pointer !important;
}

/* Enhancing UI animations */
.app-container {
    perspective: 1000px;
}

/* Animations for hero bits */
.animated-ring {
    position: absolute;
    border-radius: 50%;
    border: 2px dashed rgba(212, 175, 55, 0.4);
    animation: spin 20s linear infinite;
    z-index: 0;
}
.ring-1 {
    width: 300px;
    height: 300px;
    top: 50px;
    right: 50px;
}
.ring-2 {
    width: 200px;
    height: 200px;
    top: 100px;
    right: 100px;
    border: 1px dotted rgba(26, 54, 93, 0.5);
    animation: spin-reverse 15s linear infinite;
}

@keyframes spin-reverse {
    to { transform: rotate(-360deg); }
}

.g-card-3 {
    top: 50%;
    left: 20%;
    font-size: 1.1rem;
    font-weight: 500;
    animation-delay: 1s;
    z-index: 2;
}

/* Glow effects on hover for inputs and cards */
.glass-panel:hover {
    box-shadow: 0 10px 25px -5px rgba(212, 175, 55, 0.15), 0 8px 10px -6px rgba(26, 54, 93, 0.1);
}
"""

if '/* Custom Cursors */' not in css_text:
    css_text += "\n" + cursor_addition
    with open(css_file, 'w', encoding='utf-8') as f:
        f.write(css_text)

# Also replace nayasetu in js files
for js_file in ['web-platform/app.js', 'web-platform/data.js']:
    if os.path.exists(js_file):
        with open(js_file, 'r', encoding='utf-8') as f:
            js_text = f.read()
        js_text = js_text.replace('NayaSetu', 'NyaaySetu')
        js_text = js_text.replace('nayasetu', 'nyaaysetu')
        with open(js_file, 'w', encoding='utf-8') as f:
            f.write(js_text)

print('Success')
