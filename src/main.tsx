import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(<App />);

const APP_VER = "v3";
(window as any).__ET_VER = APP_VER;

let reloadedNow = false;
function reloadOnce(tag: string) {
  if (reloadedNow) return;
  reloadedNow = true;
  const k = "et-reloaded-" + tag;
  try {
    if (sessionStorage.getItem(k)) return;
    sessionStorage.setItem(k, "1");
  } catch {
    /* storage blocked */
  }
  window.location.reload();
}

if ("serviceWorker" in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController && !reloadedNow) {
      reloadedNow = true;
      window.location.reload();
    }
  });
  const start = () => {
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .then((reg) => {
        const check = () => {
          reg.update().catch(() => {});
          fetch("./version.json?t=" + Date.now(), { cache: "no-store" })
            .then((r) => (r.ok ? r.json() : null))
            .then((j) => {
              if (!j || !j.v || j.v === APP_VER) return;
              window.setTimeout(() => {
                const go = () => reloadOnce("ver-" + j.v);
                if ("caches" in window) {
                  caches
                    .keys()
                    .then((ks) =>
                      Promise.all(
                        ks
                          .filter((x) => x.startsWith("eight-track") && x !== "eight-track-" + j.v)
                          .map((x) => caches.delete(x))
                      )
                    )
                    .then(go, go);
                } else {
                  go();
                }
              }, 2500);
            })
            .catch(() => {});
        };
        check();
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") check();
        });
        window.addEventListener("focus", check);
      })
      .catch(() => {});
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
}
