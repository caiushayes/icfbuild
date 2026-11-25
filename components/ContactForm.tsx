"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/content";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-lg bg-surface px-3 py-3 text-[16px] tracking-[-0.01em] text-[#101014] outline-none ring-1 ring-transparent transition placeholder:text-black/30 focus:bg-white focus:ring-navy/40";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus("error");
      setError("The contact form isn't configured yet. Please email us directly.");
      return;
    }

    setStatus("sending");
    setError("");
    const data = new FormData(form);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: "New quote request from icfbuild.ca",
          from_name: "icfbuild.ca",
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
          botcheck: data.get("botcheck"),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Something went wrong.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4 rounded-xl border border-black/5 bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
    >
      <label className="flex flex-col gap-1.5 text-[13px] text-muted">
        Name*
        <input name="name" type="text" required placeholder="name" autoComplete="name" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] text-muted">
        Email*
        <input name="email" type="email" required placeholder="email" autoComplete="email" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] text-muted">
        Phone Number
        <input name="phone" type="tel" placeholder="phone" autoComplete="tel" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] text-muted">
        Message*
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Hello, I'd like to get a quote..."
          className={`${field} min-h-[150px] resize-y`}
        />
      </label>

      {/* Honeypot for bots */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <button
        type="submit"
        disabled={status === "sending"}
        className="h-10 w-full rounded-full bg-accent text-[14px] font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Submit"}
      </button>

      <p className="text-[12px] leading-relaxed text-muted">
        We use your name, email, phone, and message only to respond to your quote request.
        Submissions are sent securely via Web3Forms to{" "}
        <a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-[#101014]">
          {site.email}
        </a>
        .
      </p>

      <p role="status" aria-live="polite" className="min-h-5 text-center text-[14px]">
        {status === "success" && <span className="text-green-700">Thanks! We&apos;ll be in touch shortly.</span>}
        {status === "error" && <span className="text-accent">{error}</span>}
      </p>
    </form>
  );
}
