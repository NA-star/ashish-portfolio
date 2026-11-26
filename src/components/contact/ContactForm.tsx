"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { contact } from "@/data/portfolio";

const fieldClass =
  "w-full rounded-xl border border-line bg-ink2/80 px-4 py-3 text-sm text-fg outline-none transition-colors placeholder:text-muted focus:border-neon/60 focus:ring-1 focus:ring-neon/40";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject =
      String(data.get("subject") ?? "").trim() || `Portfolio enquiry from ${name}`;

    const body = `${message}\n\n— ${name} (${email})`;

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-line bg-card/40 p-5 backdrop-blur-md sm:p-6"
    >
      <div>
        <label htmlFor="name" className="sr-only">
          Name
        </label>
        <input id="name" name="name" required placeholder="Name *" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="Email *"
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="subject" className="sr-only">
          Subject
        </label>
        <input id="subject" name="subject" placeholder="Subject" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Message *"
          className={`${fieldClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neon px-6 py-3 font-semibold text-ink transition-all duration-300 hover:shadow-[0_0_28px_rgba(182,243,107,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
      >
        Send Message <Send size={18} aria-hidden="true" />
      </button>

      {submitted && (
        <p role="status" className="text-center text-sm text-muted">
          Your email app should have opened with the message ready to send.
        </p>
      )}
    </form>
  );
}