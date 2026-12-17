"""Builds the NEXORA logo system (SVG + PNG). Run: py make_brand.py"""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
PAL = {
  "light": dict(frame="#1FE5C6", left="#EAF4F4", diag="#1FE5C6", right="#0E9C9A", word="#FFFFFF", sub="#93A7AE"),
  "dark":  dict(frame="#0BA894", left="#06121A", diag="#0BA894", right="#0B6F70", word="#06121A", sub="#4A5A60"),
}
def symbol(c, x=0, y=0, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})">'
      f'<path d="M4 20V4h16" fill="none" stroke="{c["frame"]}" stroke-width="5" stroke-linecap="square"/>'
      f'<path d="M60 44v16H44" fill="none" stroke="{c["frame"]}" stroke-width="5" stroke-linecap="square"/>'
      f'<rect x="14" y="14" width="10" height="36" fill="{c["left"]}"/>'
      f'<polygon points="14,14 24,14 50,50 40,50" fill="{c["diag"]}"/>'
      f'<rect x="40" y="14" width="10" height="36" fill="{c["right"]}"/></g>')
FONT = '<style>@import url("https://fonts.googleapis.com/css2?family=Sora:wght@700&amp;display=swap");</style>'
def svg(w, h, body, bg=None):
    r = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{FONT}{r}{body}</svg>\n'
def word(c, x, y, size, tagline=False):
    t = f'<text x="{x}" y="{y}" font-family="Sora, Manrope, Arial, sans-serif" font-weight="700" font-size="{size}" letter-spacing="{size*0.16:.1f}" fill="{c["word"]}">NEXORA</text>'
    if tagline:
        t += f'<text x="{x+2}" y="{y+size*0.62:.0f}" font-family="Sora, Arial, sans-serif" font-weight="600" font-size="{size*0.24:.1f}" letter-spacing="{size*0.05:.1f}" fill="{c["sub"]}">SMARTER SYSTEMS. BETTER BUSINESS.</text>'
    return t
files = {}
for v, c in PAL.items():
    files[f"nexora-logo-{v}.svg"] = svg(420, 96, symbol(c, 8, 16, 1.0) + word(c, 96, 64, 40))
    files[f"nexora-logo-{v}-tagline.svg"] = svg(460, 110, symbol(c, 8, 18, 1.15) + word(c, 104, 60, 40, True))
    files[f"nexora-symbol-{v}.svg"] = svg(64, 64, symbol(c))
files["favicon.svg"] = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#06121A"/>'
    + symbol(PAL["light"], 6, 6, 0.8125).replace('stroke-width="5"', 'stroke-width="6"') + '</svg>\n')
for n, s in files.items():
    open(os.path.join(HERE, n), "w", encoding="utf-8").write(s)
print("wrote", len(files), "svg files")

# PNG exports + brand board, rendered with the real Sora font
from playwright.sync_api import sync_playwright
def uri(n): return "file:///" + os.path.join(HERE, n).replace("\\", "/")
board = f'''<html><head><link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Manrope:wght@400;600&display=swap" rel="stylesheet">
<style>body{{margin:0;font-family:Manrope;background:#050F15;color:#EAF4F4}}.g{{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:40px}}
.c{{border-radius:18px;padding:34px;min-height:180px;display:flex;flex-direction:column;justify-content:space-between}}.c img{{max-width:100%}}
.l{{font:600 12px Sora;letter-spacing:.14em;text-transform:uppercase;opacity:.7;margin-bottom:18px}}h1{{font:800 34px Sora;margin:40px 40px 0;letter-spacing:.02em}}
.sw{{display:flex;gap:14px;padding:0 40px 40px}}.sw div{{flex:1;border-radius:14px;padding:16px;font:600 13px Sora;height:90px;display:flex;align-items:flex-end}}</style></head><body>
<h1>NEXORA · Logo system</h1><div class="g">
<div class="c" style="background:#0A1A22"><div class="l">1 · Primary (light, for dark backgrounds)</div><img src="{uri('nexora-logo-light.png')}"></div>
<div class="c" style="background:#F4F8F8;color:#06121A"><div class="l">2 · Dark version (for light backgrounds)</div><img src="{uri('nexora-logo-dark.png')}"></div>
<div class="c" style="background:#0A1A22"><div class="l">3 · Primary with tagline</div><img src="{uri('nexora-logo-light-tagline.png')}"></div>
<div class="c" style="background:#0A1A22;flex-direction:row;align-items:center;gap:40px"><div><div class="l">4 · Symbol + 5 · Favicon</div></div>
<img src="{uri('nexora-symbol-light.svg')}" width="120"><img src="{uri('favicon.svg')}" width="64"><img src="{uri('favicon.svg')}" width="32"><img src="{uri('favicon.svg')}" width="16"></div>
</div><div class="sw"><div style="background:#050F15;border:1px solid #1d3540">Midnight #050F15</div><div style="background:#0A1A22">Deep navy #0A1A22</div>
<div style="background:#1FE5C6;color:#06121A">Turquoise #1FE5C6</div><div style="background:#0E9C9A">Teal #0E9C9A</div><div style="background:#EAF4F4;color:#06121A">Ice #EAF4F4</div><div style="background:#93A7AE;color:#06121A">Mist #93A7AE</div></div></body></html>'''
open(os.path.join(HERE, "_board.html"), "w", encoding="utf-8").write(board)
with sync_playwright() as p:
    b = p.chromium.launch()
    def shot(name, out, w, h, scale=2, transparent=True):
        pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=scale)
        if name.endswith(".svg"):
            inner = open(os.path.join(HERE, name), encoding="utf-8").read()
            pg.set_content('<html><head><link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700&display=swap" rel="stylesheet">'
                           '<style>html,body{margin:0;background:transparent}svg{display:block}</style></head><body>' + inner + '</body></html>')
            pg.evaluate("document.fonts.ready")
        else:
            pg.goto(uri(name))
        pg.wait_for_timeout(1200)
        pg.screenshot(path=os.path.join(HERE, out), omit_background=transparent, full_page=not name.endswith(".svg")); pg.close()
    for v in PAL:
        shot(f"nexora-logo-{v}.svg", f"nexora-logo-{v}.png", 420, 96, 3)
        shot(f"nexora-logo-{v}-tagline.svg", f"nexora-logo-{v}-tagline.png", 460, 110, 3)
        shot(f"nexora-symbol-{v}.svg", f"nexora-symbol-{v}-512.png", 64, 64, 8)
    shot("favicon.svg", "favicon-180.png", 64, 64, 2.8125)
    shot("favicon.svg", "favicon-512.png", 64, 64, 8)
    shot("_board.html", "nexora-brand-board.png", 1200, 700, 1, False)
    b.close()
os.remove(os.path.join(HERE, "_board.html"))
print("png done")
