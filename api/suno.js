const OAUTH_BASE = "https://studio-api-prod.suno.com/api/v2/external/oauth";
const MCP_URL = "https://api.suno.com/mcp";
const DEFAULT_CLIENT_ID = "dcr-tueOl5nlnQyE-XWh0D2plQ";
const DEFAULT_REDIRECT = "https://ensocreativehouse-ui.github.io/eight-track/";
const DEFAULT_SCOPE = "api:v0 credits:spend download library:read library:search library:write offline_access profile:read";

function setCors(req, res) {
  const origin = req.headers.origin || "";
  if (
    origin === "https://ensocreativehouse-ui.github.io" ||
    origin.startsWith("http://127.0.0.1:") ||
    origin.startsWith("http://localhost:")
  ) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  } else {
    res.setHeader("Access-Control-Allow-Origin", "https://ensocreativehouse-ui.github.io");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

async function mcpRpc(accessToken, method, params, sessionId) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    Authorization: "Bearer " + accessToken,
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;
  const r = await fetch(MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id: Date.now(), method, params }),
  });
  const sid = r.headers.get("mcp-session-id") || sessionId || "";
  const ct = r.headers.get("content-type") || "";
  const raw = await r.text();
  let parsed = null;
  if (ct.includes("text/event-stream")) {
    const lines = raw.split("\n").filter((l) => l.startsWith("data:"));
    for (let i = lines.length - 1; i >= 0; i--) {
      try {
        parsed = JSON.parse(lines[i].slice(5).trim());
        break;
      } catch {}
    }
  } else {
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = { raw };
    }
  }
  return { ok: r.ok, status: r.status, sessionId: sid, data: parsed };
}

async function initMcp(accessToken) {
  return mcpRpc(accessToken, "initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "eight-track", version: "3.0.0" },
  });
}

function extractToolPayload(rpcData) {
  const res = rpcData && rpcData.result;
  if (!res) return rpcData;
  if (res.structuredContent) return res.structuredContent;
  const textBlock = Array.isArray(res.content) ? res.content.find((c) => c.type === "text") : null;
  if (textBlock && textBlock.text) {
    try {
      return JSON.parse(textBlock.text);
    } catch {
      return { text: textBlock.text };
    }
  }
  return res;
}

export default async function handler(req, res) {
  setCors(req, res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method === "GET") {
    return res.status(200).json({ ok: true, service: "eight-track-suno-proxy", version: "3.0" });
  }
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const action = body.action;

  try {
    if (action === "register") {
      const redirectUri = body.redirectUri || DEFAULT_REDIRECT;
      if (redirectUri === DEFAULT_REDIRECT) {
        return res.status(200).json({
          client_id: DEFAULT_CLIENT_ID,
          authorization_endpoint: OAUTH_BASE + "/authorize/",
          scope: DEFAULT_SCOPE,
        });
      }
      const r = await fetch(OAUTH_BASE + "/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_name: "Eight Track Studio",
          redirect_uris: [redirectUri],
          grant_types: ["authorization_code", "refresh_token"],
          response_types: ["code"],
          token_endpoint_auth_method: "none",
        }),
      });
      const data = await r.json();
      if (!r.ok) return res.status(r.status).json({ error: "DCR failed", detail: data });
      return res.status(200).json({
        client_id: data.client_id,
        authorization_endpoint: OAUTH_BASE + "/authorize/",
        scope: data.scope || DEFAULT_SCOPE,
      });
    }

    if (action === "token") {
      const form = new URLSearchParams();
      if (body.refresh_token) {
        form.set("grant_type", "refresh_token");
        form.set("refresh_token", body.refresh_token);
        form.set("client_id", body.client_id || DEFAULT_CLIENT_ID);
      } else {
        form.set("grant_type", "authorization_code");
        form.set("code", body.code || "");
        form.set("code_verifier", body.code_verifier || "");
        form.set("redirect_uri", body.redirect_uri || DEFAULT_REDIRECT);
        form.set("client_id", body.client_id || DEFAULT_CLIENT_ID);
      }
      const r = await fetch(OAUTH_BASE + "/token/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form.toString(),
      });
      const data = await r.json();
      return res.status(r.status).json(data);
    }

    const token = body.access_token || "";
    if (!token) return res.status(401).json({ error: "Missing Suno access token" });

    if (action === "create") {
      const init = await initMcp(token);
      if (!init.ok) return res.status(init.status).json({ error: "Suno MCP init failed", detail: init.data });

      const args = {
        title: String(body.title || "Eight Track Session").slice(0, 256),
        style: String(body.style || "").slice(0, 1000),
        lyrics: String(body.lyrics || "").slice(0, 5000),
        instrumental: Boolean(body.instrumental),
        model: body.model || "v6.1",
      };
      if (!body.miniMode && body.negative_style) {
        args.negative_style = String(body.negative_style).slice(0, 1000);
      }
      const created = await mcpRpc(token, "tools/call", { name: "audio-create", arguments: args }, init.sessionId);
      if (!created.ok) return res.status(created.status).json({ error: "Suno create failed", detail: created.data });
      return res.status(200).json({ ok: true, sessionId: created.sessionId, result: extractToolPayload(created.data) });
    }

    if (action === "status") {
      const init = await initMcp(token);
      if (!init.ok) return res.status(init.status).json({ error: "Suno MCP init failed", detail: init.data });
      const ids = Array.isArray(body.ids) ? body.ids : [];
      const clips = [];
      for (const id of ids.slice(0, 4)) {
        const ret = await mcpRpc(token, "tools/call", { name: "audio-retrieve", arguments: { id } }, init.sessionId);
        if (ret.ok) clips.push(extractToolPayload(ret.data));
      }
      return res.status(200).json({ ok: true, clips });
    }

    if (action === "credits") {
      const init = await initMcp(token);
      if (!init.ok) return res.status(init.status).json({ error: "Suno MCP init failed", detail: init.data });
      const prof = await mcpRpc(token, "tools/call", { name: "profile-retrieve", arguments: {} }, init.sessionId);
      return res.status(200).json({ ok: prof.ok, profile: extractToolPayload(prof.data) });
    }

    return res.status(400).json({ error: "Unknown action" });
  } catch (e) {
    return res.status(500).json({ error: String(e && e.message ? e.message : e) });
  }
}
