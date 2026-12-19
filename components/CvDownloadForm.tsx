"use client";

import Link from "next/link";
import Script from "next/script";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function CvDownloadForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const renderTurnstile = useCallback(() => {
    if (!turnstileSiteKey || !containerRef.current || !window.turnstile || widgetIdRef.current) return;

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: turnstileSiteKey,
      action: "cv_download",
      appearance: "interaction-only",
      size: "flexible",
      theme: "auto",
      callback: setToken,
      "error-callback": () => {
        setToken("");
        setFormState("error");
        setMessage("The security check could not load. Please refresh and try again.");
      },
      "expired-callback": () => setToken(""),
      "timeout-callback": () => setToken(""),
    });
  }, []);

  useEffect(() => {
    renderTurnstile();
    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [renderTurnstile]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    if (!String(form.get("email")).trim() && !String(form.get("phone")).trim()) {
      setFormState("error");
      setMessage("Please enter an email address or a phone number.");
      return;
    }

    setFormState("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(form), turnstileToken: token }),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => ({}))) as { message?: string };
        throw new Error(result.message || "We could not fetch the CV. Please try again soon.");
      }

      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = "Prem_Pratap_Singh_Resume.pdf";
      link.click();
      // Safari starts the download after click() returns, so the URL has to outlive it.
      setTimeout(() => URL.revokeObjectURL(url), 60_000);

      setFormState("success");
      setMessage("Thank you. The CV is in your downloads.");
    } catch (error) {
      setFormState("error");
      setMessage(error instanceof Error ? error.message : "Please try again soon.");
    } finally {
      // Each security token works once.
      setToken("");
      if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
    }
  };

  const submitting = formState === "submitting";
  const fieldClass =
    "paper-control mt-2 w-full px-4 py-2.5 text-base placeholder:text-muted-foreground disabled:cursor-wait disabled:opacity-65";

  return (
    <form onSubmit={handleSubmit} className="max-w-md">
      {turnstileSiteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderTurnstile}
        />
      ) : null}

      <label htmlFor="cv-email" className="block text-sm font-medium">
        Email address
      </label>
      <input
        id="cv-email"
        type="email"
        name="email"
        autoComplete="email"
        maxLength={254}
        disabled={submitting}
        aria-describedby="cv-status"
        className={fieldClass}
      />

      <label htmlFor="cv-phone" className="mt-5 block text-sm font-medium">
        Or phone number
      </label>
      <input
        id="cv-phone"
        type="tel"
        name="phone"
        autoComplete="tel"
        maxLength={30}
        disabled={submitting}
        aria-describedby="cv-status"
        className={fieldClass}
      />

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="cv-website">Website</label>
        <input id="cv-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div ref={containerRef} className="mt-5 w-full overflow-hidden empty:hidden" />

      <button
        type="submit"
        disabled={submitting || !token}
        className="btn-primary mt-6 disabled:cursor-wait disabled:opacity-60"
      >
        {submitting
          ? "Downloading…"
          : !turnstileSiteKey
            ? "Unavailable"
            : token
              ? "Download CV"
              : "Checking…"}
      </button>

      <p
        id="cv-status"
        role={formState === "error" ? "alert" : "status"}
        aria-live="polite"
        className={`mt-4 min-h-6 text-sm ${formState === "error" ? "text-danger" : "text-foreground"}`}
      >
        {message || (turnstileSiteKey ? "" : "The CV download is temporarily unavailable.")}
      </p>

      <p className="mt-2 text-sm text-muted-foreground">
        Your details are emailed to me and are not added to the newsletter.{" "}
        <Link href="/privacy" target="_blank" className="underline underline-offset-4">
          Privacy notice
        </Link>
      </p>
    </form>
  );
}
