import { defaultSiteContent, type SiteConfig } from "../config/site";

// Refresh only the shipped wording; keep dashboard edits and the stored document intact.
export function refreshPublicCopy(content: SiteConfig): SiteConfig {
  // Current dashboard documents are authoritative, except for the known incorrect package URL.
  if (content.schemaVersion >= 5) return {
    ...content,
    projects: content.projects.map((project) => project.slug !== "dart-nostr" ? project : {
      ...project,
      link: project.link === "https://pub.dev/packages/nostr" ? "https://pub.dev/packages/dart_nostr" : project.link,
      ...(project.references && { references: project.references.map((reference) => ({ ...reference, href: reference.href === "https://pub.dev/packages/nostr" ? "https://pub.dev/packages/dart_nostr" : reference.href })) }),
    }),
  };
  // Same legacy string, different new text in summary than in the hero subline.
  const OLD_SUMMARY = "I help startups and businesses turn ideas, technical challenges, and unfinished products into reliable, production-ready software.";
  const OLD_BIO = "I am an independent software engineer and product builder based in Casablanca. I help startups and businesses turn ideas, technical challenges, and unfinished products into reliable, production-ready software. My work spans product engineering, integrations, AI features, and existing products, with Flutter, Dart, backend systems, APIs, and developer tooling as specializations.";
  const updated: Record<string, string> = {
    "I build software. From complex integrations to complete products.": defaultSiteContent.copy.hero.title,
    [OLD_SUMMARY]: defaultSiteContent.copy.hero.subline,
    "Quality work, built efficiently and shipped fast.": defaultSiteContent.copy.hero.subline,
    "Discuss your project": defaultSiteContent.copy.nav.primaryCta,
    "What I can build for you": defaultSiteContent.copy.services.heading,
    "Ready to work with you.": defaultSiteContent.copy.services.heading,
    "Selected work": defaultSiteContent.copy.work.heading,
    "Five products that show the range: a live API intelligence platform, a widely used open-source SDK, a production mobile product, a fintech SDK, and a protocol library.": defaultSiteContent.copy.work.body,
    "Independent software engineer and product builder helping startups and businesses ship SaaS, mobile apps, integrations, AI features, and production software.": defaultSiteContent.seo.description,
    "Mohamed Anas Fikhi — Software Engineer & Product Builder": defaultSiteContent.seo.title,
    "Products, SDKs, and protocol libraries. Each case study states what was built, what I owned, and what can be verified.": defaultSiteContent.copy.workPage.body,
    "Services": defaultSiteContent.copy.servicesPage.heading,
    "I reply by email with questions or a suggested call.": defaultSiteContent.copy.contactPage.asideSteps[1],
    [OLD_BIO]: defaultSiteContent.personal.bio,
  };
  const replace = (value: string) => updated[value] ?? value;
  const { copy } = content;
  const legacySignals: Record<string, string> = {
    reqistry: "3,090 APIs tracked / 5K+ Android downloads",
    flutterguard: "v0.3.4 shipped / offline by design",
    "dart-openai": "664 GitHub stars / 18k pub downloads",
    "dart-nostr": "51 GitHub stars / 25+ NIPs",
  };
  const processTitles = content.process.map((step) => step.title);
  const process = processTitles[0] === "Discuss" && processTitles[3] === "Deliver"
    ? defaultSiteContent.process.map((step) => ({ ...step }))
    : content.process;
  const problems = content.problems.includes("I need to connect several APIs to my product.")
    ? [...defaultSiteContent.problems]
    : content.problems;
  const oldQuoteAnswer = "Every project is scoped individually. After reviewing your requirements, I will discuss the approach, deliverables, and proposal with you.";
  const newQuoteAnswer = defaultSiteContent.faq.find((entry) => entry.question === "How do you quote projects?")!.answer;
  const hasLegacyQuote = content.faq.some((entry) => entry.question === "How do you quote projects?" && entry.answer === oldQuoteAnswer);
  const faq = hasLegacyQuote
    ? [
        ...content.faq.map((entry) => (entry.question === "How do you quote projects?" ? { ...entry, answer: newQuoteAnswer } : entry)),
        ...defaultSiteContent.faq.filter((entry) => !content.faq.some((existing) => existing.question === entry.question)),
      ]
    : content.faq;
  const correctNostrLink = (url: string) => url === "https://pub.dev/packages/nostr" ? "https://pub.dev/packages/dart_nostr" : url;
  return {
    ...content,
    seo: {
      ...content.seo,
      title: replace(content.seo.title),
      description: replace(content.seo.description),
    },
    personal: {
      ...content.personal,
      headline: replace(content.personal.headline),
      bio: replace(content.personal.bio),
      summary: content.personal.summary === OLD_SUMMARY ? defaultSiteContent.personal.summary : replace(content.personal.summary),
    },
    process,
    problems,
    faq,
    // Replace the requested shipped case-study editions, not later dashboard replacements.
    projects: content.projects.map(project => {
      if (!legacySignals[project.slug] || project.signal !== legacySignals[project.slug]) {
        return project.slug === "dart-nostr"
          ? { ...project, link: correctNostrLink(project.link), ...(project.references && {
              references: project.references.map(reference => ({ ...reference, href: correctNostrLink(reference.href) })),
            }) }
          : project;
      }
      const replacement = defaultSiteContent.projects.find(item => item.slug === project.slug)!;
      return { ...replacement, order: project.order, featured: project.featured, media: project.media?.map(media => {
        const updated = replacement.media?.find(item => item.src === media.src);
        return updated ? { ...media, alt: updated.alt, caption: updated.caption } : media;
      }) };
    }),
    copy: {
      ...copy,
      hero: { ...copy.hero, title: replace(copy.hero.title), subline: replace(copy.hero.subline), ctaPrimary: replace(copy.hero.ctaPrimary) },
      nav: { ...copy.nav, primaryCta: replace(copy.nav.primaryCta) },
      footer: { ...copy.footer, linkContact: replace(copy.footer.linkContact) },
      contactPage: { ...copy.contactPage, heading: replace(copy.contactPage.heading), asideSteps: copy.contactPage.asideSteps.map(replace) },
      services: { ...copy.services, heading: replace(copy.services.heading), body: copy.services.body ? replace(copy.services.body) : defaultSiteContent.copy.services.body },
      servicesPage: { ...copy.servicesPage, heading: replace(copy.servicesPage.heading) },
      work: { ...copy.work, heading: replace(copy.work.heading), body: replace(copy.work.body) },
      workPage: { ...copy.workPage, body: replace(copy.workPage.body) },
    },
  };
}
