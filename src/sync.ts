import { SavedSong, SupabaseSyncConfig } from "./types";

/**
 * Optional Phone <-> Mac sync via Supabase REST + Email Magic Link.
 * Switched OFF by default; app works 100% offline without it.
 */

export async function sendMagicLink(cfg: SupabaseSyncConfig): Promise<{ ok: boolean; msg: string }> {
  if (!cfg.url.trim() || !cfg.anonKey.trim() || !cfg.email.trim()) {
    return { ok: false, msg: "Enter project URL, anon key and email first." };
  }
  const base = cfg.url.trim().replace(/\/+$/, "");
  const res = await fetch(base + "/auth/v1/otp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: cfg.anonKey.trim(),
    },
    body: JSON.stringify({
      email: cfg.email.trim(),
      create_user: true,
      email_redirect_to: window.location.origin + window.location.pathname,
    }),
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    return { ok: false, msg: "Magic link failed (" + res.status + ") " + txt.slice(0, 80) };
  }
  return { ok: true, msg: "Magic link sent! Open it on this device." };
}

export function extractSupabaseHashToken(): string | null {
  const hash = window.location.hash || "";
  if (!hash.includes("access_token=")) return null;
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const token = params.get("access_token");
  if (token) {
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {}
  }
  return token;
}

export async function syncLibraryWithSupabase(
  cfg: SupabaseSyncConfig,
  localSongs: SavedSong[]
): Promise<{ ok: boolean; songs?: SavedSong[]; msg: string }> {
  if (!cfg.enabled || !cfg.url.trim() || !cfg.anonKey.trim() || !cfg.accessToken.trim()) {
    return { ok: false, msg: "Sign in via magic link first." };
  }
  const base = cfg.url.trim().replace(/\/+$/, "");
  const headers = {
    "Content-Type": "application/json",
    apikey: cfg.anonKey.trim(),
    Authorization: "Bearer " + cfg.accessToken.trim(),
  };

  // Upsert local songs
  if (localSongs.length > 0) {
    const rows = localSongs.map((s) => ({
      id: s.id,
      title: s.title,
      favourite: s.favourite,
      updated_at: s.updatedAt,
      payload: s,
    }));
    const up = await fetch(base + "/rest/v1/eight_track_songs?on_conflict=id", {
      method: "POST",
      headers: { ...headers, Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify(rows),
    });
    if (!up.ok) return { ok: false, msg: "Sync upload failed (" + up.status + ")." };
  }

  // Pull merged list
  const pull = await fetch(base + "/rest/v1/eight_track_songs?select=payload&order=updated_at.desc&limit=100", {
    method: "GET",
    headers,
  });
  if (!pull.ok) return { ok: false, msg: "Sync pull failed (" + pull.status + ")." };
  const data = (await pull.json()) as { payload: SavedSong }[];
  const merged = data.map((r) => r.payload).filter(Boolean);
  return { ok: true, songs: merged, msg: "Synced " + merged.length + " songs." };
}
