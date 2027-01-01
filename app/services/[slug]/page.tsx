import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/layout/SiteShell";
import { getProjects, getSiteContent } from "@/lib/site-content";

const SERVICE_SEO: Record<string, { title: string; description: string; h1: string; intro: string; inputs: string; output: string; done: string; faq: { question: string; answer: string }[] }> = {
  "mobile-development": {
    title: "Freelance Flutter Developer for iOS & Android",
    description: "Hire an independent Flutter developer for iOS and Android apps, SDK integrations, app audits, and release fixes. Review project proof and discuss your scope.",
    h1: "Flutter app development for iOS and Android.",
    intro: "Start with one releasable mobile flow, an ailing Flutter codebase, or an SDK/API integration blocking the app.",
    inputs: "Requirements or the existing Flutter codebase, the target flow, platforms, and current release constraint.",
    output: "A scoped mobile delivery with acceptance checks, integration boundaries, and handover notes.",
    done: "The flow runs on the agreed platform, checks pass, and your team can operate the build.",
    faq: [
      { question: "Can you improve an existing Flutter app?", answer: "Yes. Share the current codebase, the flow that needs work, and the release constraint. I can scope a feature, an SDK or API integration, or a focused audit before recommending a wider change." },
      { question: "How is a Flutter project scoped and priced?", answer: "I review the requirements or existing app first. Deliverables, acceptance checks, exclusions, and a quote are agreed in writing before implementation. A small feature and a new app need different scopes; there is no standard price or timeline." },
      { question: "Can you help prepare an iOS or Android release?", answer: "Release-readiness work can cover builds, platform behavior, store requirements, and handover within the agreed scope. Your team retains its store accounts and signing access. Store approval remains the platform's decision." },
      { question: "Who will work on the app?", answer: "You work directly with Mohamed Anas Fikhi, GWHYYY. The case studies distinguish my own products and SDKs from team contributions such as Gathr and Rollee, so you can assess the relevant work before an inquiry." },
    ],
  },
  "ai-solutions": {
    title: "AI Integration & MCP Development Services",
    description: "Add LLM features, tool calling, or MCP to your product. Work directly with an independent engineer on typed outputs, approval gates, and evaluation.",
    h1: "AI integration for real product workflows.",
    intro: "Start with one defined workflow and representative examples, not a platform rewrite or model-training project.",
    inputs: "One workflow, sample inputs and outputs, the current stack, and decisions that must stay human-approved.",
    output: "A working feature with typed outputs, permissions, an evaluation set, and a safe failure path.",
    done: "Output quality clears the agreed checks, consequential actions need approval, and fallbacks are documented.",
    faq: [
      { question: "Can you add AI to our existing product?", answer: "Yes. Start with one workflow, representative inputs and expected outputs, and the current application or backend. I scope the integration around that boundary rather than assuming a rewrite or a new model-training project." },
      { question: "How do you check whether an AI feature is ready?", answer: "We agree on representative examples, output checks, failure handling, and decisions that require human approval. The deliverable includes an evaluation set and documented limits. Model output is not treated as an accuracy or security guarantee." },
      { question: "Can you build an MCP integration or a tool-calling workflow?", answer: "Yes, when the tools and allowed actions are defined. The scope covers the connection to the existing system, input and output contracts, permission boundaries, and approval for consequential actions. Reqistry's MCP case study shows relevant public work." },
      { question: "What do you need to quote an AI integration?", answer: "Send the workflow, a few synthetic or non-sensitive examples, the current stack, and what a person must approve. I review feasibility and agree on a written scope and quote. Discovery or a bounded prototype may be the first engagement when quality requirements are still unclear." },
    ],
  },
};

export const revalidate = 300;

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { capabilities, seo, copy } = getSiteContent();
  const service = capabilities.find((item) => item.slug === slug);
  if (!service) return {};
  const pageSeo = SERVICE_SEO[service.slug];
  const url = `${seo.url}/services/${service.slug}`;
  const description = pageSeo?.description ?? service.summary;
  const title = pageSeo?.title ?? `${service.title} services`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { url, title: `${title} | ${copy.brand.name}`, description, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: `${title} | ${copy.brand.name}`, description, images: ["/opengraph-image"] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = getSiteContent();
  const { capabilities, copy, seo, personal } = content;
  const service = capabilities.find((item) => item.slug === slug);
  if (!service) notFound();
  const pageSeo = SERVICE_SEO[service.slug];

  const projects = getProjects(content).filter((project) => service.relatedProjects.includes(project.slug));
  const url = `${seo.url}/services/${service.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: service.summary,
        url,
        provider: { "@id": `${seo.url}/#person` },
        areaServed: copy.structured.areaServed,
        serviceType: service.title,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: seo.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${seo.url}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
    ],
  };

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="border-b border-line">
        <div className="shell py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="label text-muted">
            <Link href="/services" className="hover:text-ink">Services</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-ink">{service.title}</span>
          </nav>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <div>
              <h1 className="display max-w-[18ch] text-[clamp(2.6rem,6vw,5rem)] font-semibold">{pageSeo?.h1 ?? service.title}</h1>
              <p className="prose-measure mt-6 text-lg leading-8 text-muted">{service.summary}</p>
            </div>
            <div className="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-sm leading-6 text-muted">Start with this service selected, or describe the problem and I will suggest the right scope.</p>
              <Link href={`/contact?service=${service.slug}`} data-track={`service_inquiry:${service.slug}`} className="mt-5 inline-flex min-h-12 items-center bg-ink px-6 text-sm font-medium text-paper hover:bg-forest">
                {copy.nav.primaryCta}
              </Link>
              <p className="mt-5 text-xs text-muted">Direct: <a href={`mailto:${personal.email}`} className="underline underline-offset-2 hover:text-ink">{personal.email}</a></p>
            </div>
          </div>
        </div>
      </header>

      <div className="shell grid gap-12 py-12 md:py-16 lg:grid-cols-[.45fr_1fr] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="label text-muted">Good fit if</p>
          <ul className="mt-4 border-t border-line">
            {service.fit.filter((item) => !/^Not a fit/i.test(item)).map((item) => (
              <li key={item} className="border-b border-line py-4 text-sm leading-6">{item}</li>
            ))}
          </ul>
          {service.fit.some((item) => /^Not a fit/i.test(item)) && (
            <p className="mt-4 border-l-2 border-line pl-3 text-xs leading-5 text-muted">
              {service.fit.find((item) => /^Not a fit/i.test(item))}
            </p>
          )}
          <p className="label mt-8 text-muted">Related work</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`} className="flex items-baseline justify-between gap-3 border-b border-line py-3 hover:text-forest">
                  {project.name}
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <div className="space-y-5">
            {service.detail.map((paragraph) => (
              <p key={paragraph} className="prose-measure text-lg leading-8">{paragraph}</p>
            ))}
          </div>

          {pageSeo && (
            <section className="mt-12 border-t border-line pt-8" aria-labelledby="start-title">
              <h2 id="start-title" className="text-2xl font-semibold tracking-[-.04em]">How we start</h2>
              <p className="prose-measure mt-4 text-lg leading-8">{pageSeo.intro}</p>
              <dl className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-3">
                <div><dt className="label text-muted">You send</dt><dd className="mt-2 text-sm leading-6">{pageSeo.inputs}</dd></div>
                <div><dt className="label text-muted">First output</dt><dd className="mt-2 text-sm leading-6">{pageSeo.output}</dd></div>
                <div><dt className="label text-muted">Done when</dt><dd className="mt-2 text-sm leading-6">{pageSeo.done}</dd></div>
              </dl>
            </section>
          )}

          <section className="mt-12" aria-labelledby="includes-title">
            <h2 id="includes-title" className="text-2xl font-semibold tracking-[-.04em]">What this can include</h2>
            <ul className="mt-5 grid gap-x-8 gap-y-3 border-t border-line pt-5 sm:grid-cols-2">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 text-sm leading-6">
                  <span className="text-forest" aria-hidden="true">→</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12" aria-labelledby="examples-title">
            <h2 id="examples-title" className="text-2xl font-semibold tracking-[-.04em]">Example engagements</h2>
            <ul className="mt-5 border-t border-line">
              {service.examples.map((example) => (
                <li key={example} className="border-b border-line py-4 leading-7">{example}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-muted">Examples describe the shape of the work, not past client engagements.</p>
          </section>

          {service.engagements && service.engagements.length > 0 && (
            <section className="mt-12" aria-labelledby="engagements-title">
              <h2 id="engagements-title" className="text-2xl font-semibold tracking-[-.04em]">Engagement shapes</h2>
              <p className="mt-2 text-sm leading-6 text-muted">Starting points, not fixed packages. Every engagement is scoped and quoted case by case; no fixed prices or delivery dates are published here.</p>
              <div className="mt-5 grid gap-5 border-t border-line pt-5">
                {service.engagements.map((engagement) => (
                  <article key={engagement.title} className="border-b border-line pb-5">
                    <h3 className="text-lg font-medium tracking-[-.03em]">{engagement.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{engagement.summary}</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div>
                        <p className="label text-muted">Includes</p>
                        <ul className="mt-2 space-y-1 text-sm leading-6">
                          {engagement.includes.map((item) => <li key={item}>· {item}</li>)}
                        </ul>
                      </div>
                      <div>
                        <p className="label text-muted">Outside this shape</p>
                        <ul className="mt-2 space-y-1 text-sm leading-6 text-muted">
                          {engagement.notIncluded.map((item) => <li key={item}>· {item}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {engagement.proofSlug && (
                        <Link href={`/work/${engagement.proofSlug}`} className="link-arrow inline-flex items-center gap-1 font-medium">
                          Proof: {projects.find((project) => project.slug === engagement.proofSlug)?.name ?? engagement.proofSlug} <span aria-hidden="true">→</span>
                        </Link>
                      )}
                      <Link href={`/contact?service=${service.slug}${engagement.proofSlug ? `&from=${engagement.proofSlug}` : ""}`} className="underline underline-offset-2 hover:text-forest">
                        Discuss this shape
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section className="mt-12" aria-labelledby="related-title">
              <h2 id="related-title" className="text-2xl font-semibold tracking-[-.04em]">Related case studies</h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {projects.map((project) => {
                  const image = project.media?.[0];
                  return (
                    <Link key={project.slug} href={`/work/${project.slug}`} className="group border-t border-line pt-4">
                      {image && (
                        <div className="relative aspect-[16/10] overflow-hidden border border-line bg-panel">
                          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]" />
                        </div>
                      )}
                      <div className="mt-4 flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-medium">{project.name}</h3>
                        <span className="text-forest transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-muted">{project.signal}</p>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {pageSeo && (
            <section className="mt-12 border-t border-line pt-8" aria-labelledby="buying-questions-title">
              <h2 id="buying-questions-title" className="text-2xl font-semibold tracking-[-.04em]">Before you start</h2>
              <div className="mt-5 divide-y divide-line border-y border-line">
                {pageSeo.faq.map((entry) => (
                  <details key={entry.question}>
                    <summary className="min-h-12 cursor-pointer py-4 text-sm font-medium">{entry.question}</summary>
                    <p className="prose-measure pb-5 text-sm leading-7 text-muted">{entry.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <section className="mt-12 border border-line bg-panel p-6 md:p-8">
            <h2 className="text-2xl font-semibold tracking-[-.04em]">{copy.servicesPage.ctaHeading}</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted">This service is already selected in the form. Describe the problem; you can change the selection if another category fits better.</p>
            <Link href={`/contact?service=${service.slug}`} className="mt-6 inline-flex min-h-12 items-center bg-ink px-6 text-sm font-medium text-paper hover:bg-forest">
              {copy.nav.primaryCta}
            </Link>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
