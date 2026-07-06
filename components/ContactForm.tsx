"use client";

import { useState } from "react";
import { contactMessageSchema } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const parsed = contactMessageSchema.safeParse({
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? "Invalid input.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setErrorMessage(
          payload?.error ?? "Something went wrong. Please try again.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMessage(
        "Could not reach the server. Check your connection and try again.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 border border-accept/40 bg-accept-tint px-4 py-4"
      >
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-accept font-mono text-xs font-bold text-white"
        >
          ✓
        </span>
        <p className="text-sm font-medium text-ink">
          Message received — we&rsquo;ll get back to you by email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
      <label>
        <span className="sr-only">Your email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@yourplant.com"
          className="h-12 w-full border border-line-strong bg-panel px-4 text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
        />
      </label>
      <label>
        <span className="sr-only">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Your question or a bit about your plant…"
          className="w-full border border-line-strong bg-panel px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
        />
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="h-12 self-start bg-signal px-6 text-sm font-semibold text-white transition-colors hover:bg-signal-deep disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-reject">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
