import { Calendar, Check, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CompanyImage } from "./CompanyImage";
import { experience, experienceSection } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden pt-10 pb-24 lg:pt-14 lg:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-aqua/10 blur-[140px]" />
        <div className="absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-neon/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[55fr_45fr] lg:gap-16">
        {/* Left: timeline */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow={experienceSection.eyebrow}
              title={experienceSection.title}
              highlight={experienceSection.highlight}
            />
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative mt-12 pl-10">
              {/* vertical line + dot */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1.75 top-2 w-px bg-linear-to-b from-neon via-neon/40 to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 h-4 w-4 rounded-full bg-neon shadow-[0_0_16px_#B6F36B]"
              />

              <h3 className="font-heading text-2xl font-semibold sm:text-3xl">
                {experience.company}
              </h3>
              <p className="mt-2 text-lg text-fg/90">{experience.role}</p>

              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <Calendar size={15} aria-hidden="true" />
                  {experience.period}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={15} aria-hidden="true" />
                  {experience.location}
                </span>
              </p>

              <ul className="mt-6 space-y-3">
                {experience.points.map((point) => (
                  <li key={point} className="flex gap-3 text-fg/85">
                    <Check
                      size={18}
                      className="mt-1 shrink-0 text-neon"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Right: company image */}
        <Reveal x={40} y={0} delay={0.2}>
          <div
            className="relative mx-auto aspect-4/3 w-full max-w-lg -rotate-3 overflow-hidden rounded-2xl p-0.5"
            style={{
              background:
                "linear-gradient(135deg, #B6F36B 0%, rgba(182,243,107,0.1) 50%, #00D9FF 100%)",
              boxShadow:
                "0 0 60px rgba(182,243,107,0.2), 0 0 90px rgba(0,217,255,0.12)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[calc(1rem-2px)] bg-card">
              {/* Photo ke liye: <CompanyImage src="/company.jpg" ... /> */}
              <CompanyImage src="/company.jpg" alt={`${experience.company} office`} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}