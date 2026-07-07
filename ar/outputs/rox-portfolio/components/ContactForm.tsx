"use client";

import { Mail, Send } from "lucide-react";

export function ContactForm() {
  return (
    <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
      <label>
        <span>Name</span>
        <input name="name" placeholder="Your name" autoComplete="name" />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
      </label>
      <label className="full">
        <span>Project brief</span>
        <textarea name="message" placeholder="Tell RoX what you want to build..." rows={5} />
      </label>
      <button type="submit">
        <Send size={18} />
        Send message
      </button>
      <a href="mailto:hello@rox.dev" className="email-link">
        <Mail size={16} />
        hello@rox.dev
      </a>
    </form>
  );
}
