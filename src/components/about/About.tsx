import { Briefcase, FolderKanban, Layers, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about, profile } from "@/data/portfolio";

const statIcons = [Briefcase, FolderKanban, Layers];

export function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden pt-10 pb-24 lg:pt-14 lg:pb-32"
    >
      {/* soft background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-neon/10 blur-[120px]" />
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-aqua/10 blur-[140px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[55fr_45fr] lg:gap-16">
        {/* Left: text */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow={about.eyebrow}
              title={about.title}
              highlight={about.highlight}
            />
          </Reveal>

          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-fg/85">
            {about.paragraphs.map((text, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <p className="mt-8 flex items-center gap-2 text-sm text-muted">
              <MapPin size={16} className="text-neon" aria-hidden="true" />
              {profile.location}
            </p>
          </Reveal>
        </div>

        {/* Right: stats card */}
        <Reveal x={40} y={0} delay={0.2}>
          <div className="rounded-3xl border border-line bg-card/40 p-4 shadow-[0_0_60px_rgba(0,0,0,0.4)] backdrop-blur-md sm:p-5">
            <ul className="space-y-4">
              {about.stats.map((stat, i) => {
                const Icon = statIcons[i];
                return (
                  <li
                    key={stat.title}
                    className="flex items-center gap-5 rounded-2xl border border-line bg-ink2/70 p-5 transition-colors duration-300 hover:border-neon/40"
                  >
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-neon/30 bg-neon/10 text-neon">
                      <Icon size={26} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-xl font-semibold">{stat.title}</p>
                      <p className="text-sm text-muted">{stat.subtitle}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}