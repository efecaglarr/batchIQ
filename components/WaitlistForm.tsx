"use client";

import { useEffect, useRef, useState } from "react";
import { INDUSTRIES, waitlistSignupSchema } from "@/lib/validation";

const INDUSTRY_LABELS: Record<(typeof INDUSTRIES)[number], string> = {
  chemical: "Chemical",
  textile: "Textile",
  food: "Food & beverage",
  other: "Other batch production",
};

type Status = "idle" | "submitting" | "success" | "error";

// Captures UTM parameters or the referrer so the `source` column records
// where a signup came from. Read once on mount; empty string means direct.
function readSource(): string {
  const params = new URLSearchParams(window.location.search);
  const utm = ["utm_source", "utm_medium", "utm_campaign"]
    .map((key) => {
      const value = params.get(key);
      return value ? `${key}=${value}` : null;
    })
    .filter(Boolean)
    .join("&");
  if (utm) return utm;
  return document.referrer ? `referrer=${document.referrer}` : "";
}

export default function WaitlistForm({
  variant,
  id,
}: {
  variant: "hero" | "compact";
  id?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const sourceRef = useRef("");

  useEffect(() => {
    sourceRef.current = readSource().slice(0, 500);
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const industryValue = data.get("industry");
    const candidate = {
      email: String(data.get("email") ?? ""),
      industry:
        typeof industryValue === "string" && industryValue !== ""
          ? industryValue
          : undefined,
      source: sourceRef.current || undefined,
    };

    const parsed = waitlistSignupSchema.safeParse(candidate);
    if (!parsed.success) {
      setErrorMessage(
        parsed.error.issues[0]?.message ?? "Enter a valid email address.",
      );
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/waitlist", {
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
        id={id}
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
          You&rsquo;re on the list — we&rsquo;ll reach out when we open access.
        </p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={handleSubmit} noValidate className="w-full">
      <div
        className={
          variant === "hero"
            ? "flex flex-col gap-3 sm:flex-row"
            : "flex flex-col gap-3 sm:flex-row sm:justify-center"
        }
      >
        <label className="flex-1 sm:max-w-sm">
          <span className="sr-only">Work email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@yourplant.com"
            className="h-12 w-full border border-line-strong bg-panel px-4 text-sm text-ink placeholder:text-ink-faint focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
          />
        </label>

        {variant === "hero" && (
          <label className="sm:w-48">
            <span className="sr-only">Industry (optional)</span>
            <select
              name="industry"
              defaultValue=""
              className="h-12 w-full cursor-pointer border border-line-strong bg-panel px-3 text-sm text-ink-soft focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
            >
              <option value="">Industry (optional)</option>
              {INDUSTRIES.map((industry) => (
                <option key={industry} value={industry}>
                  {INDUSTRY_LABELS[industry]}
                </option>
              ))}
            </select>
          </label>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="h-12 shrink-0 bg-signal px-6 text-sm font-semibold text-white transition-colors hover:bg-signal-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Joining…" : "Join the waitlist"}
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-2 text-sm font-medium text-reject">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
