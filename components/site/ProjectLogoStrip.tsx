import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/config/site";
import { projectPresentation } from "./project-presentation";

// Static index instead of an auto-scrolling marquee: no duplicated DOM, no motion to pause.
export default function ProjectLogoStrip({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  return (
    <section aria-label="Projects and teams" className="border-b border-line">
      <div className="shell py-6">
        <p className="text-xs text-muted">Built by me. Built with others.</p>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {projects.map((project) => {
            const presentation = projectPresentation[project.slug];
            return (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`} className="flex min-h-12 items-center gap-3 border border-line bg-raised px-3 py-2 text-sm transition-colors hover:border-forest">
                  <span className="brand-tile shrink-0">
                    {presentation?.logo ? (
                      <Image src={presentation.logo} alt="" width={32} height={32} className="brand-logo" />
                    ) : (
                      <span className="brand-monogram" aria-hidden="true">{presentation?.initials || project.name.slice(0, 2)}</span>
                    )}
                  </span>
                  <span className="min-w-0 truncate">{project.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
