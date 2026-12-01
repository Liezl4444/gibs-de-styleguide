"""Build standalone.html: index.html with styles and scripts inlined.

Run from the repo root:  python3 tools/build_standalone.py
"""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf-8")
css = (root / "assets/styles.css").read_text(encoding="utf-8")

def inline_script(name: str) -> str:
    js = (root / "assets" / name).read_text(encoding="utf-8")
    return "<script>\n" + js.replace("</script", "<\\/script") + "\n</script>"

link = '<link rel="stylesheet" href="assets/styles.css">'
assert link in html, "stylesheet link not found"
html = html.replace(link, "<style>\n" + css + "\n</style>")
for name in ("guide.js", "tools.js"):
    tag = f'<script src="assets/{name}"></script>'
    assert tag in html, f"{tag} not found"
    html = html.replace(tag, inline_script(name))

(root / "standalone.html").write_text(html, encoding="utf-8")
print("standalone.html written,", len(html), "characters")
