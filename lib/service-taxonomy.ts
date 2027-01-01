export const SERVICE_IDS = ["mobile-development", "ai-solutions", "freedom-tech"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const CONTACT_SERVICE_OPTIONS = [
  { slug: "mobile-development", label: "Mobile Development" },
  { slug: "ai-solutions", label: "AI Solutions" },
  { slug: "freedom-tech", label: "Nostr, Lightning & Freedom Tech" },
  { slug: "not-sure", label: "Not sure yet" },
] as const;

export const LEGACY_SERVICE_MAP: Record<string, string> = {
  "product-engineering": "mobile-development",
  "existing-product-development": "mobile-development",
  "integrations-infrastructure": "not-sure",
  "ai-engineering": "ai-solutions",
  "business-intelligence": "ai-solutions",
  "delivery-partner": "not-sure",
  "freedom-tech": "freedom-tech",
  other: "not-sure",
  "not-sure": "not-sure",
  "mobile-development": "mobile-development",
  "ai-solutions": "ai-solutions",
};

export function normalizeContactService(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const slug = LEGACY_SERVICE_MAP[value.trim().toLowerCase()];
  return slug && CONTACT_SERVICE_OPTIONS.some((option) => option.slug === slug) ? slug : undefined;
}

export function canonicalProjectServices(services: unknown): ServiceId[] {
  if (!Array.isArray(services)) return [];
  const canonical: ServiceId[] = [];
  for (const raw of services) {
    if (typeof raw !== "string") continue;
    const slug = raw.trim().toLowerCase();
    const mapped =
      slug === "product-engineering" || slug === "existing-product-development" || slug === "mobile-development"
        ? "mobile-development"
        : slug === "ai-engineering" || slug === "business-intelligence" || slug === "ai-solutions"
          ? "ai-solutions"
          : slug === "freedom-tech" ? slug : null;
    // Preserve stored order so already-canonical documents are left untouched.
    if (mapped && !canonical.includes(mapped)) canonical.push(mapped);
  }
  return canonical;
}

export function serviceLabel(slug: string): string {
  return CONTACT_SERVICE_OPTIONS.find((option) => option.slug === slug)?.label ?? slug;
}
