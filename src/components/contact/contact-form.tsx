"use client";

import { useState, type FormEvent } from "react";

import { site } from "@/content/site";

const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

type FormStatus = "idle" | "submitting" | "success" | "error";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const fieldClassName =
  "w-full rounded-md border border-line bg-surface px-4 py-3 text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none";

function validate(name: string, email: string, message: string): FieldErrors {
  const errors: FieldErrors = {};

  if (name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }

  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  if (!endpoint) {
    return (
      <div className="rounded-lg border border-line bg-surface p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Form not connected
        </p>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
          The contact form is being configured. Until it is tested, please send
          your message directly by email.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-5 inline-flex rounded-full bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-fg"
        >
          Email {site.email}
        </a>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!endpoint) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("company")) {
      setStatus("success");
      return;
    }

    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const nextErrors = validate(name, email, message);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-accent/40 bg-surface p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Message sent
        </p>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
          Thank you — your message has been submitted. I will reply to the
          email address you provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-busy={status === "submitting"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="eyebrow block">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClassName}
            placeholder="Your name"
          />
          {errors.name ? (
            <p id="name-error" className="text-xs text-danger">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="eyebrow block">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClassName}
            placeholder="you@example.com"
          />
          {errors.email ? (
            <p id="email-error" className="text-xs text-danger">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="eyebrow block">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldClassName} resize-y`}
          placeholder="What are you working on?"
        />
        {errors.message ? (
          <p id="message-error" className="text-xs text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>

      <input
        type="hidden"
        name="subject"
        defaultValue="Portfolio — new message from {{ name }}"
      />

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-fg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>
        <a
          href={`mailto:${site.email}`}
          className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg"
        >
          Or email directly
        </a>
      </div>

      <p aria-live="polite" className="text-xs text-fg-muted">
        {status === "error"
          ? "The message could not be sent. Please try again or email me directly."
          : null}
      </p>
    </form>
  );
}
