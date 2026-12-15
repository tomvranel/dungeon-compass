"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    whTooltips?: Record<string, unknown>;
  }
}

const SCRIPT_ID = "wowhead-tooltips";

/**
 * Loads Wowhead's tooltip script once the page is idle. It must not run before React has hydrated:
 * on touch devices it adds attributes to every link, which would break hydration.
 */
export function WowheadTooltips() {
  useEffect(() => {
    let cancelled = false;
    const inject = () => {
      if (cancelled || document.getElementById(SCRIPT_ID)) return;
      window.whTooltips = { colorLinks: false, iconizeLinks: false, renameLinks: false };
      const s = document.createElement("script");
      s.id = SCRIPT_ID;
      s.src = "https://wow.zamimg.com/js/tooltips.js";
      s.async = true;
      document.body.appendChild(s);
    };
    const whenIdle = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(inject, { timeout: 4000 });
      else setTimeout(inject, 1500);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
    };
  }, []);
  return null;
}
