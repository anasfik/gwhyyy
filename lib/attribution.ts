export type Attribution = { source: string; medium: string; campaign: string };

export const EMPTY_ATTRIBUTION: Attribution = { source: "", medium: "", campaign: "" };
export const ATTRIBUTION_STORAGE_KEY = "gwhyyy:attribution";

// Only these values are kept; anything else non-empty becomes "unknown" so
// arbitrary query strings are never stored as campaign metadata.
const SOURCES = new Set(["github", "linkedin", "x", "twitter", "newsletter", "email", "referral", "community"]);
const MEDIUMS = new Set(["profile", "social", "email", "referral", "campaign", "community"]);
const CAMPAIGN_PATTERN = /^[a-z0-9][a-z0-9_-]{0,39}$/;

function normalizeToken(raw: unknown, allowed: Set<string>): string {
  if (typeof raw !== "string") return "";
  const value = raw.trim().toLowerCase();
  if (!value) return "";
  return allowed.has(value) ? value : "unknown";
}

function normalizeCampaign(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const value = raw.trim().toLowerCase();
  if (!value) return "";
  return CAMPAIGN_PATTERN.test(value) ? value : "unknown";
}

export function normalizeAttribution(input: unknown): Attribution {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ...EMPTY_ATTRIBUTION };
  const raw = input as Record<string, unknown>;
  return {
    source: normalizeToken(raw.source ?? raw.utm_source, SOURCES),
    medium: normalizeToken(raw.medium ?? raw.utm_medium, MEDIUMS),
    campaign: normalizeCampaign(raw.campaign ?? raw.utm_campaign),
  };
}

export function parseAttributionFromSearch(search: string): Attribution {
  const params = new URLSearchParams(search);
  return normalizeAttribution({
    source: params.get("utm_source"),
    medium: params.get("utm_medium"),
    campaign: params.get("utm_campaign"),
  });
}

export function hasAttribution(attribution: Attribution): boolean {
  return Boolean(attribution.source || attribution.medium || attribution.campaign);
}
