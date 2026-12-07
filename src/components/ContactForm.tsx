"use client";

import type { FormEvent } from "react";

const fieldClass =
  "w-full border border-surface-2 bg-canvas px-4 py-3 text-fg placeholder:text-muted focus:border-accent";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    window.alert("Thanks for your message! This demo form does not send email.");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-2">
        <label htmlFor="contact-name" className="font-medium">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className={fieldClass}
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="contact-email" className="font-medium">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={fieldClass}
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="contact-message" className="font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          className={fieldClass}
        />
      </div>
      <button
        type="submit"
        className="w-fit border border-accent bg-accent px-5 py-3 font-medium text-canvas transition-colors hover:bg-accent-soft"
      >
        Send message
      </button>
      <p className="text-sm text-muted">
        This demo form shows a confirmation only; it does not send or store your message.
      </p>
    </form>
  );
}
