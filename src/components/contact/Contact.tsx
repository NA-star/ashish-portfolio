import { Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { ContactForm } from "./ContactForm";
import { contact, contactSection } from "@/data/portfolio";

const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "");

export function Contact() {
  const links = [
    { href: `mailto:${contact.email}`, label: contact.email, icon: <Mail size={20} aria-hidden="true" /> },
    {
      href: contact.linkedin,
      label: stripProtocol(contact.linkedin),
      icon: <LinkedinIcon className="h-5 w-5" />,
    },
    {
      href: contact.github,
      label: stripProtocol(contact.github),
      icon: <GithubIcon className="h-5 w-5" />,
    },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden pt-10 pb-24 lg:pt-14 lg:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -bottom-32 -right-24 h-112 w-md rounded-full bg-aqua/15 blur-[140px]" />
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-neon/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow={contactSection.eyebrow}
              title={contactSection.title}
              highlight={contactSection.highlight}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-muted">{contactSection.text}</p>

            <ul className="mt-8 space-y-4">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-4 text-fg/85 transition-colors hover:text-neon"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-card/60 text-neon transition-colors group-hover:border-neon/50">
                      {link.icon}
                    </span>
                    <span className="break-all text-sm sm:text-base">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal x={40} y={0} delay={0.2}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}