
const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const ROOT = "/workspace/eight-track";
const SHOTS = "/workspace/eight-track-shots";
const BASE = process.env.BASE_URL || "";
const PREFIX = process.env.PREFIX || "v2";
const PORT_CDP = process.env.CDP || "9241";
fs.mkdirSync(SHOTS, { recursive: true });
const MIME = { ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let filePath = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) filePath = path.join(ROOT, "index.html");
  res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  let baseUrl = BASE;
  if (!baseUrl) { await new Promise((r) => server.listen(0, "127.0.0.1", r)); baseUrl = "http://127.0.0.1:" + server.address().port + "/"; }
  const chrome = spawn("/usr/bin/google-chrome", ["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--remote-debugging-port=" + PORT_CDP,"--window-size=390,844","about:blank"], { stdio: "ignore" });
  let fail = false;
  try {
    let wsUrl = "";
    for (let i = 0; i < 40; i++) {
      try { const list = await (await fetch("http://127.0.0.1:" + PORT_CDP + "/json")).json(); const page = list.find((t) => t.type === "page"); if (page && page.webSocketDebuggerUrl) { wsUrl = page.webSocketDebuggerUrl; break; } } catch {}
      await sleep(150);
    }
    const ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let nextId = 1; const pending = new Map();
    ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } };
    const send = (method, params = {}) => new Promise((res, rej) => { const id = nextId++; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
    await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send("Page.navigate", { url: baseUrl });
    await send("Runtime.evaluate", { expression: "localStorage.clear()" });
    await send("Page.navigate", { url: baseUrl });
    await sleep(1500);
    const evalJs = async (e) => (await send("Runtime.evaluate", { expression: e, returnByValue: true })).result?.value;
    const clickText = async (n) => {
      const ok = await evalJs('(() => { const b = Array.from(document.querySelectorAll("button")).find(x => x.textContent && x.textContent.trim().includes(' + JSON.stringify(n) + ')); if (!b) return false; b.click(); return true; })()');
      if (!ok) throw new Error("Missing btn " + n);
      await sleep(220);
    };
    const clickAria = async (n) => { const ok = await evalJs('(() => { const b = document.querySelector(' + JSON.stringify('button[aria-label="' + n + '"]') + '); if (!b) return false; b.click(); return true; })()'); if (!ok) throw new Error("Missing aria " + n); await sleep(220); };
    const clickOk = async () => { const ok = await evalJs('(() => { const b = Array.from(document.querySelectorAll("button")).find(x => ["OK","START","CONTINUE"].includes(x.getAttribute("aria-label")||"") || /^OK/.test(x.textContent.trim()) && x.querySelector("span span")); if (!b) return false; b.click(); return true; })()'); if (!ok) throw new Error("Missing OK"); await sleep(240); };
    const check = async (tag) => {
      const m = await evalJs('(() => { const de = document.documentElement; const pre = document.querySelector("pre"); return { sh: de.scrollHeight, ih: window.innerHeight, sw: de.scrollWidth, iw: window.innerWidth, bodyScroll: document.body.scrollHeight, ver: window.__ET_VER, caption: (document.querySelector("[aria-label=\\"8-channel track progress\\"]")||{}).parentElement ? document.querySelector("[aria-label=\\"8-channel track progress\\"]").parentElement.innerText.split("\\n").pop() : "" }; })()');
      const bad = m.sh > m.ih || m.sw > m.iw;
      console.log(tag, JSON.stringify(m), bad ? "OVERFLOW" : "ok");
      if (bad) fail = true;
    };
    const shot = async (name) => { const { data } = await send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(path.join(SHOTS, PREFIX + "-" + name + ".png"), Buffer.from(data, "base64")); };
    await check("home"); await shot("01-home");
    if (PREFIX === "v2-live") { ws.close(); return; }
    await clickOk();
    await clickAria("Next option");
    await check("genre"); await shot("02-genre");
    await clickOk();
    console.log("auto-advance to vibe:", await evalJs('document.body.innerText.includes("What should it feel like?")'));
    await clickOk(); // vibe
    await clickAria("Next option"); await clickOk(); // sample phone
    // drums
    await clickAria("Next option");
    await check("drums"); await shot("03-drums");
    await clickOk();
    await clickAria("Next option");
    await check("bass-vocoder"); await shot("04-bass-vocoder");
    await clickOk();
    await clickText("Wild");
    await check("wildcard"); await shot("05-wildcard");
    await clickOk();
    await clickOk(); // tension
    await check("instruments"); await shot("06-instruments");
    await clickOk(); await clickOk(); // perf
    await clickAria("Next option"); await clickOk(); // deep male
    await clickAria("Next option"); await clickOk();
    await clickOk(); // structure
    await check("tricks"); await shot("07-tricks-vortex");
    await clickOk(); await clickOk(); // master -> output
    await sleep(300);
    await check("output"); await shot("08-output");
    await clickText("Tweak Section");
    for (let i = 0; i < 5; i++) await clickAria("Next option");
    await check("tweak"); await shot("09-tweak");
    await clickOk(); await clickOk();
    await sleep(300);
    await check("output-tweaked"); await shot("10-output-tweaked");
    await clickText("Edit"); await check("edit"); await shot("11-edit");
    await clickText("Init"); await check("init"); await shot("12-init");
    // large text check
    await clickText("Home"); await clickText("Size"); 
    await clickOk(); await check("step-size-lg"); await shot("13-step-large-text");
    ws.close();
  } catch (e) { console.error("ERR", e); fail = true; }
  finally { chrome.kill(); server.close(); if (fail) process.exitCode = 1; }
})();
