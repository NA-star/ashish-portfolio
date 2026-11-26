import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TechIcon } from "@/components/ui/TechIcon";
import type { Project } from "@/data/portfolio";

interface ProjectDetailProps {
  project: Project;
  next: Project;
}

export function ProjectDetail({ project, next }: ProjectDetailProps) {
  return (
    <section className="relative isolate overflow-hidden pt-10 pb-24 lg:pt-14 lg:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-neon/10 blur-[130px]" />
        <div className="absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-aqua/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-neon"
        >
          <ArrowLeft size={16} aria-hidden="true" /> All projects
        </Link>

        <Reveal>
          <header className="mt-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-1 font-mono text-xs text-neon">
              <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#B6F36B]" />
              {project.status}
            </p>
            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">{project.tagline}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.liveUrl && (
                <ButtonLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live Demo
                </ButtonLink>
              )}
              {project.githubUrl && (
                <ButtonLink
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  GitHub
                </ButtonLink>
              )}
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="relative mt-10 aspect-16/10 overflow-hidden rounded-2xl p-0.5"
            style={{
              background:
                "linear-gradient(135deg, #B6F36B 0%, rgba(182,243,107,0.1) 50%, #00D9FF 100%)",
              boxShadow: "0 0 60px rgba(182,243,107,0.15), 0 0 90px rgba(0,217,255,0.1)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[calc(1rem-2px)] bg-card">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  priority
                  sizes="(min-width: 1152px) 1100px, 100vw"
                  className="object-cover object-top"
                />
              ) : (
                <p className="grid h-full place-items-center font-mono text-sm text-muted">
                  Screenshot coming soon
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div>
            <Reveal>
              <h2 className="font-heading text-2xl font-semibold">
                Project <span className="text-neon">overview</span>
              </h2>
              <div className="mt-5 space-y-4 leading-relaxed text-fg/85">
                {project.overview.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-12 font-heading text-2xl font-semibold">
                What it <span className="text-neon">does</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-fg/85">
                    <Check size={18} className="mt-1 shrink-0 text-neon" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal x={30} y={0} delay={0.15}>
            <aside className="space-y-6 rounded-2xl border border-line bg-card/50 p-6 backdrop-blur-md lg:sticky lg:top-24">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-xs tracking-[0.15em] text-muted">TYPE</dt>
                  <dd className="mt-1 text-fg/90">{project.type}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs tracking-[0.15em] text-muted">MY ROLE</dt>
                  <dd className="mt-1 text-fg/90">{project.role}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs tracking-[0.15em] text-muted">STATUS</dt>
                  <dd className="mt-1 text-fg/90">{project.status}</dd>
                </div>
              </dl>

              <div>
                <p className="font-mono text-xs tracking-[0.15em] text-muted">TECH STACK</p>
                <ul className="mt-3 grid grid-cols-2 gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2 rounded-lg border border-line bg-ink2/80 px-3 py-2 text-xs text-fg/85"
                    >
                      <TechIcon name={t} size={16} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </Reveal>
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <Reveal>
            <h2 className="mt-14 font-heading text-2xl font-semibold">
              More <span className="text-neon">screens</span>
            </h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {project.gallery.map((src) => (
                <li
                  key={src}
                  className="relative aspect-16/10 overflow-hidden rounded-xl border border-line bg-card"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screen`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal>
          <Link
            href={`/projects/${next.slug}`}
            className="group mt-16 flex items-center justify-between gap-4 rounded-2xl border border-line bg-card/50 p-6 backdrop-blur-md transition-all duration-300 hover:border-neon/50"
          >
            <span>
              <span className="block font-mono text-xs tracking-[0.15em] text-muted">
                NEXT PROJECT
              </span>
              <span className="mt-1 block font-heading text-xl font-semibold">{next.title}</span>
            </span>
            <ArrowRight
              size={22}
              className="text-muted transition-all group-hover:translate-x-1 group-hover:text-neon"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}