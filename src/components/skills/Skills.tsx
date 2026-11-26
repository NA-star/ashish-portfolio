import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { otherSkills, skills, skillsSection } from "@/data/portfolio";
import { TiltCard } from "@/components/ui/TiltCard";

export function Skills() {
  return (
    <section id="skills" className="relative isolate overflow-hidden pt-10 pb-24 lg:pt-14 lg:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-aqua/10 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-neon/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={skillsSection.eyebrow}
            title={skillsSection.title}
            highlight={skillsSection.highlight}
            description={skillsSection.description}
          />
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <li key={skill.name}>
              <Reveal delay={(i % 4) * 0.08} className="h-full">
                <TiltCard className="h-full">
                <div className="group flex h-full flex-col items-center gap-4 rounded-2xl border border-line bg-card/50 px-4 py-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-neon/50 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl border border-line bg-ink2/80 transition-colors group-hover:border-neon/40">
                    <TechIcon name={skill.name} size={34} />
                  </span>
                  <span className="text-sm font-medium text-fg/90">{skill.name}</span>
                </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <div className="mt-12">
            <p className="font-mono text-xs tracking-[0.2em] text-muted">ALSO WORKED WITH</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {otherSkills.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-full border border-line bg-ink2/70 px-4 py-2 text-sm text-fg/80 transition-colors duration-300 hover:border-neon/50 hover:text-neon"
                >
                  <TechIcon name={name} size={16} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}