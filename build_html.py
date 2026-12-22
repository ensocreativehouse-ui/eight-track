import pathlib, base64

root = pathlib.Path("/workspace/eight-track")
bundle = (root / ".bundle.js").read_text("utf-8").replace("<\/script", "<\\/script")

def b64(name):
    return base64.b64encode((root / "fonts" / name).read_bytes()).decode("ascii")

fonts = (
    "@font-face{font-family:'Atkinson Hyperlegible';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/ttf;base64," + b64("atkinson-regular.ttf") + ") format('truetype')}"
    "@font-face{font-family:'Atkinson Hyperlegible';font-style:normal;font-weight:700;font-display:swap;src:url(data:font/ttf;base64," + b64("atkinson-bold.ttf") + ") format('truetype')}"
    "@font-face{font-family:'Outfit';font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/ttf;base64," + b64("outfit.ttf") + ") format('truetype')}"
)

html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Eight Track</title>
<meta name="theme-color" content="#141312">
<meta name="description" content="Eight Track: Studio Black day and night track-builder and Suno prompt desk. Works offline.">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Eight Track">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32-b8.png"><link rel="icon" type="image/png" sizes="192x192" href="icon-192-b8.png">
<link rel="apple-touch-icon" href="apple-touch-icon-b8.png">
<script>
(function(){{
  var m = null;
  try {{ m = localStorage.getItem("eight-track-mode"); }} catch (e) {{}}
  if (m !== "day" && m !== "night") {{
    m = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "night" : "day";
  }}
  document.documentElement.setAttribute("data-mode", m);
}})();
</script>
<style>
{fonts}
html,body,#root{{height:100%;height:100dvh;margin:0;padding:0;overflow:hidden}}
html,body{{background:#141312;color:#F1ECE3;overscroll-behavior:none;-webkit-text-size-adjust:100%;font-family:'Atkinson Hyperlegible',system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}}
html[data-mode="day"],html[data-mode="day"] body{{background:#EFEBE3;color:#1E1B17}}
*{{box-sizing:border-box;-webkit-tap-highlight-color:transparent}}
#root{{padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}}
@keyframes etInR{{from{{opacity:0;transform:translateX(14px)}}to{{opacity:1;transform:translateX(0)}}}}
@keyframes etInL{{from{{opacity:0;transform:translateX(-14px)}}to{{opacity:1;transform:translateX(0)}}}}
</style>
</head>
<body>
<div id="root" data-pwa="1"></div>
<noscript>Eight Track needs JavaScript turned on.</noscript>
<script>{bundle}</script>
</body>
</html>
"""

(root / "index.html").write_text(html, "utf-8")
print("Wrote index.html:", len(html), "bytes")
