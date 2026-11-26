import { Code, Lightbulb, PenTool, Rocket, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSection, processSteps } from "@/data/portfolio";
import { TiltCard } from "@/components/ui/TiltCard";

const stepIcons: LucideIcon[] = [Lightbulb, PenTool, Code, Rocket];

export function Process() {
  return (
    <section id="process" className="relative isolate overflow-hidden py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-neon/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={processSection.eyebrow}
            title={processSection.title}
            highlight={processSection.highlight}
          />
        </Reveal>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <li key={step.title}>
                <Reveal delay={i * 0.1} className="h-full">
                  <TiltCard className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-card/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-neon/50">
                    <Icon size={34} className="text-neon" aria-hidden="true" />
                    <h3 className="mt-6 font-heading text-xl font-semibold">
                      <span className="text-neon">0{i + 1}.</span> {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                  </TiltCard>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}