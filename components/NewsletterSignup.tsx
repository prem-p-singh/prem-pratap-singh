"use client";

import Script from "next/script";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

type TurnstileOptions = {
  sitekey: string;
  action?: string;
  appearance?: "always" | "execute" | "interaction-only";
  callback?: (token: string) => void;
  "error-callback"?: () => void;
  "expired-callback"?: () => void;
  "timeout-callback"?: () => void;
  size?: "normal" | "compact" | "flexible";
  theme?: "light" | "dark" | "auto";
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileOptions) => string;
      remove: (widgetId: string) => void;
      reset: (widgetId: string) => void;
    };
  }
}

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileActivated, setTurnstileActivated] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileConfigured = Boolean(turnstileSiteKey);

  const renderTurnstile = useCallback(() => {
    if (
      !turnstileSiteKey ||
      !turnstileActivated ||
      !turnstileContainerRef.current ||
      !window.turnstile ||
      turnstileWidgetIdRef.current
    ) {
      return;
    }

    turnstileWidgetIdRef.current = window.turnstile.render(
      turnstileContainerRef.current,
      {
        sitekey: turnstileSiteKey,
        action: "newsletter_signup",
        appearance: "interaction-only",
        size: "normal",
        theme: "dark",
        callback: (token) => {
          setTurnstileToken(token);
          if (formState === "error") setMessage("");
        },
        "error-callback": () => {
          setTurnstileToken("");
          setFormState("error");
          setMessage("The security check could not load. Please refresh and try again.");
        },
        "expired-callback": () => setTurnstileToken(""),
        "timeout-callback": () => setTurnstileToken(""),
      }
    );
  }, [formState, turnstileActivated, turnstileSiteKey]);

  useEffect(() => {
    if (turnstileActivated && (scriptLoaded || window.turnstile)) {
      renderTurnstile();
    }
  }, [renderTurnstile, scriptLoaded, turnstileActivated]);

  useEffect(() => {
    return () => {
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const resetTurnstile = () => {
    setTurnstileToken("");
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!turnstileConfigured) {
      setFormState("error");
      setMessage("Newsletter signup is currently configured only on prempsingh.com.");
      return;
    }

    if (!turnstileActivated) {
      setTurnstileActivated(true);
    }

    if (!turnstileToken) {
      setFormState("error");
      setMessage("Completing quick human verification below. Please click Subscribe again in a moment.");
      return;
    }

    setFormState("submitting");
    setMessage("");

    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          website: form.get("website"),
          turnstileToken,
        }),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "We could not save your subscription.");
      }

      setEmail("");
      setMessage(result.message || "Check your inbox to confirm your subscription.");
      setFormState("success");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Please try again soon.");
      setFormState("error");
    } finally {
      resetTurnstile();
    }
  };

  return (
    <div className="mt-10 border-t border-[var(--color-rule-strong)] pt-7">
      {turnstileConfigured && turnstileActivated ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setScriptLoaded(true)}
        />
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="text-sm font-medium text-ink-2">
            Monthly research notes on crop pathology and multi-omics.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          <label htmlFor="newsletter-email" className="visually-hidden">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            value={email}
            onFocus={() => setTurnstileActivated(true)}
            onChange={(event) => {
              setTurnstileActivated(true);
              setEmail(event.target.value);
            }}
            placeholder="name@organization.com"
            autoComplete="email"
            required
            disabled={formState === "submitting"}
            aria-describedby="newsletter-status"
            className="h-[42px] min-w-0 flex-1 border border-[var(--color-rule-strong)] bg-[#0a0b0d]/80 px-3.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none disabled:cursor-wait disabled:opacity-65 sm:w-64 sm:flex-initial"
          />

          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="newsletter-website">Website</label>
            <input id="newsletter-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <button
            type="submit"
            disabled={formState === "submitting"}
            className="btn-frame btn-sm h-[42px]"
          >
            {formState === "submitting" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
      </div>

      {turnstileActivated && turnstileConfigured && (
        <div
          ref={turnstileContainerRef}
          className="mt-3 max-w-[304px] overflow-hidden empty:hidden"
          aria-label="Newsletter security check"
        />
      )}

      <p
        id="newsletter-status"
        className={`mt-2.5 min-h-5 text-xs ${
          formState === "error"
            ? "text-danger"
            : formState === "success"
              ? "text-accent"
              : "text-muted"
        }`}
        role={formState === "error" ? "alert" : "status"}
        aria-live="polite"
      >
        {message || "Confirmation required. Unsubscribe anytime."}
      </p>
    </div>
  );
}
