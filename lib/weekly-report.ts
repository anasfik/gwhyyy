import type Database from "better-sqlite3";

export type WeeklyWindowMetrics = {
  pageViews: number;
  contactCtas: number;
  formStarts: number;
  acceptedInquiries: number;
  failedInquiries: number;
  duplicateRetries: number;
};

export type WeeklyReport = {
  product: "gwhyyy";
  environment: "production";
  asOf: string;
  window: { currentStart: string; currentEnd: string; previousStart: string; previousEnd: string };
  current: WeeklyWindowMetrics;
  previous: WeeklyWindowMetrics;
  lowSignal: boolean;
  caveat: string;
  dashboardPath: "/dashboard/analytics";
};

function sqlTimestamp(date: Date): string {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

export function buildWeeklyReport(db: Database.Database, asOf: Date = new Date()): WeeklyReport {
  const end = new Date(asOf);
  const currentStart = new Date(end.getTime() - 7 * 86400000);
  const previousStart = new Date(end.getTime() - 14 * 86400000);
  const endSql = sqlTimestamp(end);
  const startSql = sqlTimestamp(currentStart);
  const previousStartSql = sqlTimestamp(previousStart);
  const filter = "product = 'gwhyyy' AND environment = 'production'";

  const pageViews = (from: string, to: string) =>
    (db.prepare(`SELECT COUNT(*) AS c FROM page_views WHERE ${filter} AND created_at >= ? AND created_at < ?`).get(from, to) as { c: number }).c;
  const eventCount = (name: string, from: string, to: string) =>
    (db.prepare(`SELECT COUNT(*) AS c FROM events WHERE ${filter} AND name = ? AND created_at >= ? AND created_at < ?`).get(name, from, to) as { c: number }).c;
  const failedInquiries = (from: string, to: string) =>
    (db.prepare(`SELECT COUNT(*) AS c FROM events WHERE ${filter} AND name LIKE 'inquiry_failed:%' AND created_at >= ? AND created_at < ?`).get(from, to) as { c: number }).c;

  const metrics = (from: string, to: string): WeeklyWindowMetrics => ({
    pageViews: pageViews(from, to),
    contactCtas: eventCount("cta_contact_click", from, to),
    formStarts: eventCount("inquiry_start", from, to),
    acceptedInquiries: eventCount("inquiry_submitted", from, to),
    failedInquiries: failedInquiries(from, to),
    duplicateRetries: eventCount("inquiry_duplicate", from, to),
  });

  const current = metrics(startSql, endSql);
  const previous = metrics(previousStartSql, startSql);

  return {
    product: "gwhyyy",
    environment: "production",
    asOf: sqlTimestamp(end),
    window: { currentStart: startSql, currentEnd: endSql, previousStart: previousStartSql, previousEnd: startSql },
    current,
    previous,
    lowSignal: current.pageViews < 20,
    caveat: "Informational weekly summary. Counts are events, not unique people. Low-signal weeks (under 20 page views) are not alerts; review only with the caveats shown.",
    dashboardPath: "/dashboard/analytics",
  };
}
