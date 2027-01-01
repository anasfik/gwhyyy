import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Agency & Founder Delivery Partnerships",
  description: "Direct, scoped implementation capacity for agencies, consultants and founders. White-label delivery, integrations, automation and product improvements.",
  alternates: { canonical: "https://gwhyyy.com/partners" },
};

const steps = [
  ["Start with a pilot", "Choose a client task or internal backlog item with an explicit acceptance test."],
  ["Agree on working rules", "Set scope, access, confidentiality, ownership, communication, delivery milestones and price before work begins."],
  ["Deliver and verify", "Receive a working result, tests where appropriate, documentation and a clear handover."],
  ["Continue if it works", "Reserve monthly capacity for repeat delivery, maintenance or overflow projects. No unlimited-work promises."],
];

export default function PartnersPage() {
  return <SiteShell>
    <header className="border-b border-line"><div className="shell py-14 md:py-20">
      <p className="label text-muted">For agencies, consultants and founders</p>
      <h1 className="display mt-5 max-w-[17ch] text-[clamp(2.8rem,6vw,5rem)] font-semibold">Keep the client relationship. Get the work delivered.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">GWHYYY provides direct implementation capacity for product builds, AI and API integrations, workflow automation, software repair and business research. Work with me on a focused pilot or an ongoing scoped partnership.</p>
      <Link href="/contact?service=delivery-partner" className="mt-8 inline-flex min-h-12 items-center bg-ink px-6 text-sm font-medium text-paper hover:bg-forest">Discuss a partnership</Link>
    </div></header>
    <section className="shell py-12 md:py-16">
      <h2 className="display text-3xl font-semibold">How we work together</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-2">{steps.map(([title, body]) => <article className="border-t border-line pt-5" key={title}><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-muted">{body}</p></article>)}</div>
      <div className="mt-12 border border-line bg-panel p-6"><h2 className="text-2xl font-semibold">Engagements</h2><p className="mt-4 leading-7">A focused implementation sprint starts at $500; ongoing partnerships start at $750 per month for agreed capacity. Actual scope and price are confirmed in writing. White-label delivery is available by agreement.</p><p className="mt-4 leading-7 text-muted">See <Link href="/work" className="underline">existing work</Link> or <Link href="/services" className="underline">the service catalog</Link>. You can also email <a href="mailto:work@gwhyyy.com" className="underline">work@gwhyyy.com</a>.</p></div>
    </section>
  </SiteShell>;
}
