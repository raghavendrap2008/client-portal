"use client";

import { useEffect } from "react";
import { waTarget } from "@/lib/wa";

// Every wa.me link in the app opens the chat directly (see lib/wa.ts).
export function WaDirect() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const t = waTarget(a.href, navigator.userAgent, /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
      if (!t) return;
      e.preventDefault();
      if (t.here) location.href = t.href;
      else window.open(t.href, "_blank", "noopener");
    };
    // capture, so it runs before React's own onClick handlers (they still run: the send step marks the brief sent)
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
