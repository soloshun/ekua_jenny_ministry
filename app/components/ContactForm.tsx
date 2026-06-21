"use client";

import { useState } from "react";
import { site } from "../site";

const reasons = ["Booking / Event", "Worship Session", "Collaboration", "Prayer Request", "General"];

export default function ContactForm() {
  const [reason, setReason] = useState(reasons[0]);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`[${reason}] from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nReason: ${reason}\n\n${message}`
    );
    window.location.href = `mailto:${site.bookingEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-line bg-bg-elev/60 px-4 py-3.5 text-text placeholder:text-muted-dim outline-none transition-all focus:border-gold/60 focus:bg-bg-elev";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs uppercase tracking-wider text-muted">
            Name
          </label>
          <input name="name" required placeholder="Your full name" className={field} />
        </div>
        <div>
          <label className="mb-2 block text-xs uppercase tracking-wider text-muted">
            Email
          </label>
          <input
            name="email"
            type="email"
            required
            placeholder="you@email.com"
            className={field}
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-wider text-muted">
          Reason for reaching out
        </label>
        <div className="flex flex-wrap gap-2">
          {reasons.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setReason(r)}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${
                reason === r
                  ? "border-gold/60 bg-gold/15 text-gold-soft"
                  : "border-line text-muted hover:border-gold/30 hover:text-text"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-wider text-muted">
          Message
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about your event, date, location and vision…"
          className={`${field} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="group relative w-full overflow-hidden rounded-full bg-gold px-8 py-4 text-sm font-medium uppercase tracking-widest text-black transition-all hover:bg-gold-soft sm:w-auto"
      >
        {sent ? "Opening your mail…" : "Send Message"}
      </button>

      <p className="text-xs text-muted-dim">
        Prefer email? Write directly to{" "}
        <a href={`mailto:${site.bookingEmail}`} className="text-gold-soft underline-offset-4 hover:underline">
          {site.bookingEmail}
        </a>
      </p>
    </form>
  );
}
