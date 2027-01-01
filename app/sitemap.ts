import type { MetadataRoute } from "next";
import { getProjects, getSiteContentRecord } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const { content, updatedAt } = getSiteContentRecord();
  const base = content.seo.url;
  const updated = new Date(updatedAt);
  // Bump when page templates/metadata change; DB updatedAt only moves on dashboard edits.
  const codeLastMod = new Date("2026-12-28T00:00:00Z");
  const templateUpdated = updated > codeLastMod ? updated : codeLastMod;
  // Service detail template gained buying-question FAQs on 2026-12-26.
  const serviceTemplateDate = new Date("2026-12-26T00:00:00Z");
  const serviceTemplateUpdated = updated > serviceTemplateDate ? updated : serviceTemplateDate;
  const privacyLastMod = new Date("2026-10-06T00:00:00Z");
  const sitePrivacyLastMod = new Date("2026-10-28T00:00:00Z");

  return [
    { url: base, lastModified: templateUpdated },
    { url: `${base}/services`, lastModified: templateUpdated },
    ...content.capabilities.map((service) => ({ url: `${base}/services/${service.slug}`, lastModified: serviceTemplateUpdated })),
    { url: `${base}/work`, lastModified: templateUpdated },
    ...getProjects(content).map((project) => ({ url: `${base}/work/${project.slug}`, lastModified: updated })),
    { url: `${base}/about`, lastModified: templateUpdated },
    { url: `${base}/partners`, lastModified: templateUpdated },
    { url: `${base}/contact`, lastModified: templateUpdated },
    { url: `${base}/resume`, lastModified: templateUpdated },
    { url: `${base}/privacy`, lastModified: sitePrivacyLastMod },
    { url: `${base}/privacy/sandouk`, lastModified: privacyLastMod },
    { url: `${base}/privacy/flutterguard`, lastModified: new Date("2026-10-30T00:00:00Z") },
    { url: `${base}/privacy/flutterguard/security`, lastModified: new Date("2026-10-30T00:00:00Z") },
  ];
}
