import pathlib

root = pathlib.Path("/workspace/eight-track")
bundle = (root / ".bundle.js").read_text("utf-8").replace("</script", "<\\/script")

html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Eight Track</title>
<meta name="theme-color" content="#14171C">
<meta name="description" content="Eight Track: studio track-builder and Suno prompt desk. Works offline.">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Eight Track">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<style>
html,body,#root{{height:100%;height:100dvh;margin:0;padding:0;overflow:hidden}}
html,body{{background:#14171C;color:#F1F5F9;overscroll-behavior:none;-webkit-text-size-adjust:100%;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}}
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
