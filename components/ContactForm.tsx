"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

const ContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("Please complete name, email and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setError("");

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("success");
    form.reset();
  };

  return (
    <form onSubmit={onSubmit} className="panel space-y-4 p-6" noValidate>
      <div>
        <label htmlFor="name" className="mb-2 block text-sm">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3"
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
          {status === "loading" ? "Opening email…" : "Send message"}
        </button>
        <a className="btn btn-ghost" href={`mailto:${site.email}`}>
          Email directly
        </a>
      </div>
      {status === "error" ? <p className="text-sm text-[var(--danger)]">{error}</p> : null}
      {status === "success" ? (
        <p className="text-sm text-[var(--lime)]">
          Your email client should open with the message. If it does not, write to {site.email}.
        </p>
      ) : null}
      <p className="text-xs text-[var(--muted)]">
        This form opens your email client with a message to {site.email}.
      </p>
    </form>
  );
};

export default ContactForm;
