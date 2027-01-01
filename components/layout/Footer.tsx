import Link from "next/link";
import { getSiteContent } from "@/lib/site-content";

export default function Footer() {
  const { personal, links, copy } = getSiteContent();
  const navLinks = [
    ...copy.nav.links,
    { label: "Services", href: "/services" },
    { label: "Partnerships", href: "/partners" },
    { label: copy.footer.linkResume, href: "/resume" },
    { label: copy.footer.linkContact, href: "/contact" },
  ];

  return (
    <footer className="border-t border-line bg-panel">
      <div className="shell grid gap-8 py-10 text-sm md:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <p className="font-semibold tracking-[-.03em]">{copy.brand.name}</p>
          <p className="mt-3 max-w-sm leading-6 text-muted">{copy.footer.blurb}</p>
          <p className="mt-4 text-muted">© {new Date().getFullYear()} {personal.name}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start">
          <p className="label text-muted">{copy.footer.navigateHeading}</p>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center hover:text-forest">{link.label}</Link>
          ))}
        </nav>
        <div className="flex flex-col items-start">
          <p className="label text-muted">{copy.footer.connectHeading}</p>
          <a href={links.email} className="inline-flex min-h-11 items-center hover:text-forest">{copy.footer.linkEmail}</a>
          {personal.phone && <a href={`tel:${personal.phone}`} className="inline-flex min-h-11 items-center hover:text-forest">{personal.phone}</a>}
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-forest">GitHub <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-forest">LinkedIn <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-forest">{copy.footer.linkPrivacy}</Link>
        </div>
      </div>
    </footer>
  );
}
