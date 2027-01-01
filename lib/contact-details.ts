export const MOBILE_DETAIL_KEYS = ["platform", "appStage", "codebase", "storeStatus"] as const;
export const AI_DETAIL_KEYS = ["workflow", "inputsOutputs", "humanApproval"] as const;

export type ServiceDetails = Partial<Record<(typeof MOBILE_DETAIL_KEYS)[number] | (typeof AI_DETAIL_KEYS)[number], string>>;

const DETAIL_LABELS: Record<string, string> = {
  platform: "Mobile platform",
  appStage: "App stage",
  codebase: "Existing codebase",
  storeStatus: "Store status",
  workflow: "AI workflow",
  inputsOutputs: "Inputs and outputs",
  humanApproval: "Human approval",
};

const DETAIL_LIMITS: Record<string, number> = {
  platform: 120,
  appStage: 120,
  codebase: 200,
  storeStatus: 160,
  workflow: 500,
  inputsOutputs: 500,
  humanApproval: 500,
};

export function normalizeServiceDetails(
  service: string,
  raw: unknown,
): { ok: true; details: ServiceDetails } | { ok: false; error: string } {
  if (raw === undefined || raw === null) return { ok: true, details: {} };
  if (typeof raw !== "object" || Array.isArray(raw)) return { ok: false, error: "Invalid service details" };
  const allowed: readonly string[] =
    service === "mobile-development" ? MOBILE_DETAIL_KEYS : service === "ai-solutions" ? AI_DETAIL_KEYS : [];
  const details: ServiceDetails = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!allowed.includes(key)) {
      if (value === "" || value === undefined || value === null) continue;
      return { ok: false, error: "Unexpected service detail field" };
    }
    if (value === undefined || value === null) continue;
    if (typeof value !== "string") return { ok: false, error: "Invalid service detail value" };
    const trimmed = value.trim();
    if (!trimmed) continue;
    if (trimmed.length > (DETAIL_LIMITS[key] ?? 500)) return { ok: false, error: "Service detail too long" };
    details[key as keyof ServiceDetails] = trimmed;
  }
  return { ok: true, details };
}

export function parseStoredServiceDetails(raw: unknown): ServiceDetails {
  if (typeof raw !== "string" || !raw.trim()) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const details: ServiceDetails = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (key in DETAIL_LABELS && typeof value === "string" && value.trim()) {
        details[key as keyof ServiceDetails] = value.trim().slice(0, DETAIL_LIMITS[key] ?? 500);
      }
    }
    return details;
  } catch {
    return {};
  }
}

export function serviceDetailLabel(key: string): string {
  return DETAIL_LABELS[key] ?? key;
}

export function formatServiceDetails(raw: unknown): string[] {
  const details = typeof raw === "string" ? parseStoredServiceDetails(raw) : (raw as ServiceDetails | undefined) ?? {};
  return Object.entries(details)
    .filter((entry): entry is [string, string] => typeof entry[1] === "string" && entry[1].length > 0)
    .map(([key, value]) => `${serviceDetailLabel(key)}: ${value}`);
}
