"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  ATTRIBUTION_STORAGE_KEY,
  EMPTY_ATTRIBUTION,
  hasAttribution,
  normalizeAttribution,
  parseAttributionFromSearch,
  type Attribution,
} from "@/lib/attribution";

function storedAttribution(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) return normalizeAttribution(JSON.parse(raw));
  } catch {}
  return { ...EMPTY_ATTRIBUTION };
}

function activeAttribution(): Attribution {
  const fromUrl = parseAttributionFromSearch(window.location.search);
  if (hasAttribution(fromUrl)) {
    try {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(fromUrl));
    } catch {}
    return fromUrl;
  }
  return storedAttribution();
}

function track(payload: Record<string, unknown>) {
  if (navigator.doNotTrack === "1") return;
  const utm = activeAttribution();
  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, ...(hasAttribution(utm) ? { utm } : {}) }),
    keepalive: true,
  }).catch(() => {});
}

export default function PageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Admin pages are not audience traffic; counting them skews views and top pages.
    if (pathname.startsWith("/dashboard") || pathname === "/login") return;
    track({ path: pathname, referrer: document.referrer });

    // One delegated listener captures all CTA/outbound clicks.
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest?.("a, button") as HTMLElement | null;
      if (!el) return;

      const explicit = el.getAttribute("data-track");
      if (explicit) return void track({ path: pathname, event: explicit, referrer: "" });

      const anchor = el.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
       if (href === "/contact" || href === "#contact" || href.startsWith("/contact?") || href.startsWith("/#contact")) {
         track({ path: pathname, event: "cta_contact_click", referrer: "" });
       } else if (href.includes("calendly.com")) {
         track({ path: pathname, event: "cta_calendly_click", referrer: "" });
       } else if (href.startsWith("mailto:")) {
         track({ path: pathname, event: "email_click", referrer: "" });
       } else if (href === "/resume") {
         track({ path: pathname, event: "resume_view", referrer: "" });
       } else if (href.startsWith("/services/")) {
         track({ path: pathname, event: `service_view:${href.slice("/services/".length)}`, referrer: "" });
       } else if (href.includes("github.com")) {
         track({ path: pathname, event: "github_click", referrer: "" });
       } else if (href.includes("linkedin.com")) {
         track({ path: pathname, event: "linkedin_click", referrer: "" });
      } else if (/^https?:\/\//.test(href)) {
        track({ path: pathname, event: `outbound:${hostnameOf(href)}`, referrer: "" });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/\./g, "-");
  } catch {
    return "unknown";
  }
}
