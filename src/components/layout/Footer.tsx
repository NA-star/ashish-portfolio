import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { CurrentYear } from "./CurrentYear";
import { contact, footerText, navLinks, profile } from "@/data/portfolio";

const iconButton =
  "grid h-11 w-11 place-items-center rounded-full border border-line text-fg/80 transition-colors hover:border-neon/60 hover:text-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon";

export function Footer() {
  return (
    <footer className="relative border-t border-line/60 bg-ink2/50">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-4xl font-bold text-neon">AP.</p>
            <p className="mt-3 text-fg/90">{footerText.role}</p>
            <p className="text-sm text-muted">{footerText.tagline}</p>
          </div>

          <div className="flex items-center gap-3">
            <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconButton}>
              <GithubIcon className="h-5 w-5" />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconButton}>
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${contact.email}`} aria-label="Email" className={iconButton}>
              <Mail size={20} aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-10 border-t border-line/60 pt-8">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-fg/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-neon">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex items-center justify-between gap-4 text-sm text-muted">
          <p>
            © <CurrentYear /> {profile.name}. All rights reserved.
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full bg-neon text-ink transition-all hover:shadow-[0_0_24px_rgba(182,243,107,0.5)]"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}