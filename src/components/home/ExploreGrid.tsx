import Link from "next/link";
import { ArrowUpRight, Briefcase, FolderKanban, Mail, User, Cpu, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

const items: { href: string; title: string; text: string; icon: LucideIcon }[] = [
  { href: "/about", title: "About", text: "Who I am and how I work.", icon: User },
  { href: "/skills", title: "Skills", text: "The technologies I build with.", icon: Cpu },
  { href: "/experience", title: "Experience", text: "My work at RIAB Technologies.", icon: Briefcase },
  { href: "/projects", title: "Projects", text: "Production apps and what they do.", icon: FolderKanban },
  { href: "/contact", title: "Contact", text: "Let's build something together.", icon: Mail },
];

export function ExploreGrid() {
  return (
    <section id="explore" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="EXPLORE" title="Take a" highlight="look around." />
        </Reveal>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.href}>
              <Reveal delay={i * 0.08} className="h-full">
                <TiltCard className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full items-center gap-5 rounded-2xl border border-line bg-card/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-neon/50 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-neon/30 bg-neon/10 text-neon">
                    <item.icon size={26} aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-heading text-lg font-semibold">{item.title}</span>
                    <span className="block text-sm text-muted">{item.text}</span>
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-muted transition-colors group-hover:text-neon"
                    aria-hidden="true"
                  />
                </Link>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}