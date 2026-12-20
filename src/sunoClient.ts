import { BuiltOutput, SunoAuthState, SunoClip } from "./types";

const PKCE_VERIFIER_KEY = "eight-track-suno-pkce-verifier";
const PKCE_CLIENT_KEY = "eight-track-suno-client-id";

function randomVerifier(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let str = "";
  for (const b of bytes) str += String.fromCharCode(b);
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sha256Base64Url(input: string): Promise<string> {
  if (!crypto.subtle) return input;
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  let str = "";
  for (const b of new Uint8Array(digest)) str += String.fromCharCode(b);
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function startSunoSignIn(proxyUrl: string): Promise<{ ok: boolean; msg: string }> {
  const base = proxyUrl.trim().replace(/\/+$/, "");
  if (!base) {
    return {
      ok: false,
      msg: "Vercel Suno helper not linked yet. Use Open in Suno + Copy Next below, or import the repo on Vercel.",
    };
  }
  const redirectUri = window.location.origin + window.location.pathname;
  const regRes = await fetch(base + "/api/suno", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "register", redirectUri }),
  });
  const reg = await regRes.json();
  if (!regRes.ok || !reg.client_id) {
    return { ok: false, msg: "Suno registration refused (" + regRes.status + "). Use Open in Suno instead." };
  }
  const verifier = randomVerifier();
  const challenge = await sha256Base64Url(verifier);
  sessionStorage.setItem(PKCE_VERIFIER_KEY, verifier);
  sessionStorage.setItem(PKCE_CLIENT_KEY, reg.client_id);

  const authUrl = new URL(reg.authorization_endpoint);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("client_id", reg.client_id);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("scope", reg.scope || "api:v0 credits:spend library:read library:write offline_access profile:read");
  authUrl.searchParams.set("code_challenge", challenge);
  authUrl.searchParams.set("code_challenge_method", "S256");
  window.location.href = authUrl.toString();
  return { ok: true, msg: "Opening Suno sign-in..." };
}

export async function completeSunoOAuthCallback(proxyUrl: string): Promise<Partial<SunoAuthState> | null> {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");
  if (!code || !proxyUrl.trim()) return null;
  const verifier = sessionStorage.getItem(PKCE_VERIFIER_KEY) || "";
  const clientId = sessionStorage.getItem(PKCE_CLIENT_KEY) || "";
  if (!verifier) return null;

  const base = proxyUrl.trim().replace(/\/+$/, "");
  const redirectUri = window.location.origin + window.location.pathname;
  const res = await fetch(base + "/api/suno", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action: "token",
      code,
      code_verifier: verifier,
      client_id: clientId,
      redirect_uri: redirectUri,
    }),
  });
  try {
    window.history.replaceState(null, "", window.location.pathname);
  } catch {}
  sessionStorage.removeItem(PKCE_VERIFIER_KEY);
  if (!res.ok) return null;
  const data = await res.json();
  return {
    accessToken: data.access_token || "",
    refreshToken: data.refresh_token || "",
    expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000,
  };
}

export async function createSongInSuno(
  auth: SunoAuthState,
  output: BuiltOutput,
  miniMode: boolean
): Promise<{ ok: boolean; clips: SunoClip[]; creditsLeft?: number; msg: string }> {
  const base = auth.proxyUrl.trim().replace(/\/+$/, "");
  if (!base || !auth.accessToken) {
    return { ok: false, clips: [], msg: "Sign in with Suno first, or tap Open in Suno." };
  }
  const res = await fetch(base + "/api/suno", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action: "create",
      access_token: auth.accessToken,
      title: output.title,
      style: output.style,
      lyrics: output.lyrics,
      negative_style: miniMode ? "" : output.exclude,
      miniMode,
      instrumental: output.isInstrumental,
      model: "v6.1",
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { ok: false, clips: [], msg: data.error || "Suno request failed (" + res.status + ")" };
  }
  const rawList = Array.isArray(data.result?.clips)
    ? data.result.clips
    : Array.isArray(data.result)
    ? data.result
    : data.result?.id
    ? [data.result]
    : [];
  const clips: SunoClip[] = rawList.map((c: any, i: number) => ({
    id: String(c.id || "clip-" + i),
    title: String(c.title || output.title + " (Take " + (i + 1) + ")"),
    audioUrl: String(c.audio_url || c.audioUrl || ""),
    status: String(c.status || "queued"),
    imageUrl: c.image_url || c.imageUrl,
  }));
  const creditsLeft =
    typeof data.result?.credits_left === "number" ? data.result.credits_left : auth.creditsLeft;
  return { ok: true, clips, creditsLeft, msg: "Sent to Suno! " + (clips.length || 2) + " versions started." };
}
