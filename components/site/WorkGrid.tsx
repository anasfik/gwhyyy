import Link from "next/link";
import type { Project } from "@/config/site";
import ProjectCard from "./ProjectCard";

export const WORK_FILTERS = [
  { slug: "all", label: "All" },
  { slug: "mobile-development", label: "Mobile Development" },
  { slug: "ai-solutions", label: "AI Solutions" },
] as const;

export function normalizeWorkFocus(value: string | string[] | undefined): string {
  const requested = Array.isArray(value) ? value[0] : value;
  return WORK_FILTERS.some((filter) => filter.slug === requested) ? requested! : "all";
}

export default function WorkGrid({ projects, focus }: { projects: Project[]; focus?: string | string[] }) {
  const active = normalizeWorkFocus(focus);
  const filtered = active === "all" ? projects : projects.filter((project) => project.services?.includes(active));

  return (
    <section className="shell py-6 md:py-10" aria-label="Selected work">
      <h2 className="sr-only">Selected work projects</h2>
      <nav className="mb-5 flex flex-wrap items-center gap-2 border-b border-line pb-5" aria-label="Filter projects by service area">
        {WORK_FILTERS.map((filter) => {
          const count = filter.slug === "all" ? projects.length : projects.filter((project) => project.services?.includes(filter.slug)).length;
          const isActive = active === filter.slug;
          return (
            <Link
              key={filter.slug}
              href={filter.slug === "all" ? "/work" : `/work?focus=${filter.slug}`}
              aria-current={isActive ? "true" : undefined}
              data-track={`work_filter:${filter.slug}`}
              className={`inline-flex min-h-11 items-center gap-2 border px-4 text-sm transition-colors ${isActive ? "border-forest bg-forest text-paper" : "border-line bg-raised hover:border-forest"}`}
            >
              {filter.label}
              <span className={`font-mono text-xs ${isActive ? "text-paper/75" : "text-muted"}`}>{String(count).padStart(2, "0")}</span>
            </Link>
          );
        })}
        <p className="ml-auto text-sm text-muted" role="status" aria-live="polite">
          Showing {filtered.length} of {projects.length} projects
        </p>
      </nav>
      {filtered.length === 0 ? (
        <p className="border border-line bg-raised p-6 text-sm text-muted">No projects in this filter yet.</p>
      ) : (
        filtered.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index + 1} priority={index === 0} />
        ))
      )}
    </section>
  );
}
