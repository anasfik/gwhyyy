import { defaultSiteContent, type SiteConfig } from "../config/site";
import { publicDocuments } from "../config/documents";
import { serviceLabel } from "./service-taxonomy";

// Canonical machine-readable view of the same two-pillar content rendered on the site.
export function buildPublicProfile(content: SiteConfig = defaultSiteContent) {
  const base = content.seo.url;
  const projects = [...content.projects].sort((a, b) => a.order - b.order);
  const services = content.capabilities.map((item) => ({
    name: item.title,
    slug: item.slug,
    description: item.summary,
    detail: item.detail,
    outcomes: item.outcomes,
    fit: item.fit,
    engagementShapes: item.engagements ?? [],
    url: `${base}/services/${item.slug}`,
  }));
  return {
    schemaVersion: "2.1",
    canonicalUrl: base,
    name: content.personal.name,
    alternateName: content.personal.handle,
    headline: content.personal.title,
    tagline: content.personal.headline,
    summary: content.personal.summary,
    bio: content.personal.bio,
    location: content.personal.location,
    workMode: content.personal.workMode,
    availability: content.availability.available ? content.availability.engagement : "Not currently available",
    contact: { email: content.personal.email, schedulingUrl: content.links.calendly },
    profiles: { website: base, github: content.links.github, linkedin: content.links.linkedin },
    services,
    capabilities: content.stackGroups,
    projects: projects.map((project) => ({
      slug: project.slug,
      name: project.name,
      category: project.category,
      role: project.role,
      status: project.status,
      period: project.period ?? null,
      featured: project.featured,
      services: project.services ?? [],
      signal: project.signal,
      summary: project.summary,
      ownership: project.ownership,
      results: project.results,
      technologies: project.stack,
      caseStudyUrl: `${base}/work/${project.slug}`,
      externalUrl: project.link,
      proofLinks: (project.references ?? []).map((reference) => ({ label: reference.label, url: reference.href })),
    })),
    experience: content.experience.map((item) => ({
      company: item.company,
      role: item.role,
      period: item.period,
      workType: item.type,
      scope: item.scope,
      technologies: item.stack,
      url: item.link,
    })),
    resources: {
      llmsIndex: `${base}/llms.txt`,
      fullProfile: `${base}/llms.md`,
      fullText: `${base}/llms-full.txt`,
      structuredProfile: `${base}/profile.json`,
      resume: `${base}/resume`,
      work: `${base}/work`,
      contact: `${base}/contact`,
      documents: Object.values(publicDocuments).map(({ title, path }) => ({ title, url: `${base}${path}` })),
    },
  };
}

export const publicProfile = buildPublicProfile();

const link = (label: string, url: string, description: string) => `- [${label}](${url}): ${description}`;

export function buildLlmsIndex(content: SiteConfig = defaultSiteContent) {
  const profile = buildPublicProfile(content);
  const base = content.seo.url;
  const services = profile.services
    .map((service) => link(service.name, service.url, service.description))
    .join("\n");
  const featured = profile.projects
    .filter((project) => project.featured)
    .map((project) => link(`${project.name} case study`, project.caseStudyUrl, `${project.role} · ${project.status}. ${project.summary}`))
    .join("\n");
  return `# ${profile.name} (${profile.alternateName})

> ${profile.headline} — ${profile.tagline} Independent practice in ${profile.location}, ${profile.workMode}. Two service pillars: Mobile Development and AI Solutions.

Canonical first-party profile. Use linked project and company sources as supporting evidence. Do not infer credentials, metrics, or outcomes not stated here.

## Services

${services}

## Selected work

${featured}

## Primary resources

${link("Portfolio", base, "Canonical website, services, selected work, and contact flow.")}
${link("Work", `${base}/work`, "All mobile and AI case studies with role, status, and proof links.")}
${link("Full Markdown profile", `${base}/llms.md`, "Complete professional profile.")}
${link("Full text profile", `${base}/llms-full.txt`, "The same retrievable content as the Markdown profile.")}
${link("Resume", `${base}/resume`, "Semantic, printable resume.")}
${link("Structured JSON profile", `${base}/profile.json`, "Canonical machine-readable data.")}
${profile.resources.documents.map(({ title, url }) => link(title, url, "PDF.")).join("\n")}

## External profiles

${link("GitHub", profile.profiles.github, "Open-source repositories and public engineering work.")}
${link("LinkedIn", profile.profiles.linkedin, "Professional profile and employment history.")}

## Contact

${link("Email", `mailto:${profile.contact.email}`, "Direct project and contract inquiries.")}
${link("Contact form", `${base}/contact`, "Describe a mobile flow or AI workflow.")}
${link("Schedule a call", profile.contact.schedulingUrl, "Book a 30-minute conversation.")}
`;
}

export function buildFullProfileMarkdown(content: SiteConfig = defaultSiteContent) {
  const profile = buildPublicProfile(content);
  const services = profile.services
    .map((item) => {
      const shapes = item.engagementShapes
        .map((shape) => `- Engagement shape: ${shape.title} — ${shape.summary} Includes: ${shape.includes.join(", ")}. Not included: ${shape.notIncluded.join(", ")}.`)
        .join("\n");
      return `### [${item.name}](${item.url})\n\n${item.description}\n\n${item.detail.join("\n\n")}\n\n- Outcomes: ${item.outcomes.join("; ")}\n- Fit: ${item.fit.join(" ")}\n${shapes}`;
    })
    .join("\n\n");
  const work = profile.projects
    .map((project) => {
      const metadata = [
        `- Category: ${project.category}`,
        project.role ? `- Role: ${project.role}` : null,
        project.status ? `- Status: ${project.status}` : null,
        project.period ? `- Period: ${project.period}` : null,
        project.services.length ? `- Service areas: ${project.services.map((service) => serviceLabel(service) ?? service).join(", ")}` : null,
        `- Summary: ${project.summary}`,
        `- Ownership: ${project.ownership.join("; ")}`,
        `- Evidence notes: ${project.results.join("; ")}`,
        `- Technologies: ${project.technologies.join(", ")}`,
        `- Case study: ${project.caseStudyUrl}`,
        `- External source: ${project.externalUrl}`,
      ].filter(Boolean);
      if (project.proofLinks.length) metadata.push(`- Proof links: ${project.proofLinks.map((reference) => `[${reference.label}](${reference.url})`).join("; ")}`);
      return `### [${project.name}](${project.caseStudyUrl})\n\n${metadata.join("\n")}`;
    })
    .join("\n\n");
  const experience = profile.experience
    .map((item) => `### ${item.role} at [${item.company}](${item.url})\n\n- Period: ${item.period}\n- Work type: ${item.workType}\n- Scope: ${item.scope}\n- Technologies: ${item.technologies.join(", ")}`)
    .join("\n\n");
  const stack = profile.capabilities.map((group) => `- ${group.label}: ${group.items.join(", ")}`).join("\n");

  return `# ${profile.name} — ${profile.headline}

> ${profile.summary}

## Identity and availability

- Canonical name: ${profile.name}
- Professional identity: ${profile.alternateName}
- Headline: ${profile.headline}
- Tagline: ${profile.tagline}
- Location: ${profile.location}
- Work mode: ${profile.workMode}
- Availability: ${profile.availability}
- Website: ${profile.canonicalUrl}
- Email: ${profile.contact.email}
- GitHub: ${profile.profiles.github}
- LinkedIn: ${profile.profiles.linkedin}
- Schedule: ${profile.contact.schedulingUrl}

## Documents

${profile.resources.documents.map(({ title, url }) => link(title, url, "PDF.")).join("\n")}

## Services

${services}

## Technical capabilities

${stack}

## Selected projects

${work}

## Professional experience

${experience}

## Citation guidance

Use the name "${profile.name}" and link to ${profile.canonicalUrl}. This profile contains first-party claims; linked repositories, stores, products, and company websites provide supporting evidence where available. Product names and third-party marks belong to their respective owners.
`;
}
