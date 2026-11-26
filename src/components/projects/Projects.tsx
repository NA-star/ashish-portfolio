import Image from "next/image";
import Link from "next/link";
import { Headset, Server, Volume2, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TechIcon } from "@/components/ui/TechIcon";
import { projects, projectsSection } from "@/data/portfolio";
import { TiltCard } from "@/components/ui/TiltCard";

const projectIcons: LucideIcon[] = [Headset, Server, Volume2];

export function Projects() {
  return (
    <section id="projects" className="relative isolate overflow-hidden pt-10 pb-24 lg:pt-14 lg:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-neon/10 blur-[130px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-aqua/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={projectsSection.eyebrow}
            title={projectsSection.title}
            highlight={projectsSection.highlight}
            description={projectsSection.description}
          />
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const Icon = projectIcons[i] ?? Server;
            const href = `/projects/${project.slug}`;

            return (
              <li key={project.slug}>
                <Reveal delay={i * 0.1} className="h-full">
                  <TiltCard className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card/50 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-neon/50 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]">
                    <Link
                      href={href}
                      aria-label={`View details of ${project.title}`}
                      className="relative block aspect-16/10 overflow-hidden bg-linear-to-br from-ink2 to-card"
                    >
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="grid h-full w-full place-items-center">
                          <span className="grid h-16 w-16 place-items-center rounded-2xl border border-neon/30 bg-neon/10 text-neon">
                            <Icon size={30} aria-hidden="true" />
                          </span>
                        </span>
                      )}
                      <span className="absolute right-3 top-3 rounded-full border border-line bg-ink/80 px-3 py-1 font-mono text-[11px] text-neon backdrop-blur-sm">
                        {project.status}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-heading text-xl font-semibold">
                        <Link href={href} className="transition-colors hover:text-neon">
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.tech.slice(0, 6).map((t) => (
                          <li
                            key={t}
                            className="flex items-center gap-1.5 rounded-md border border-line bg-ink2/80 px-2.5 py-1 font-mono text-[11px] text-fg/80"
                          >
                            <TechIcon name={t} size={13} />
                            {t}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                        <ButtonLink href={href} size="sm">
                          View Details
                        </ButtonLink>
                        {project.liveUrl && (
                          <ButtonLink
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outline"
                            size="sm"
                          >
                            Live Demo
                          </ButtonLink>
                        )}
                        {project.githubUrl && (
                          <ButtonLink
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outline"
                            size="sm"
                          >
                            GitHub
                          </ButtonLink>
                        )}
                      </div>
                    </div>
                  </article>
                  </TiltCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}