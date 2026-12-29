"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { DataPostMeta } from "@/lib/data";
import type { MethodPostMeta } from "@/lib/methods";

type LabMode = "methods" | "data";

const METHOD_CHARTS: Record<string, string> = {
  "causal-mediation": "/methods/causal-mediation/proportion_mediated.png",
  "effort-normalization": "/data/xylella-fastidiosa-spread/effort_corrected.png",
  "attention-normalization": "/data/ai-attention-vs-crop-importance/papers_per_tonne.png",
};

export default function HomeEvidenceLabs({
  methods,
  dataStories,
}: {
  methods: MethodPostMeta[];
  dataStories: DataPostMeta[];
}) {
  const [mode, setMode] = useState<LabMode>("methods");

  const orderedMethods = [...methods].sort((a, b) =>
    a.slug === "causal-mediation" ? -1 : b.slug === "causal-mediation" ? 1 : 0
  );

  const items = mode === "methods" ? orderedMethods : dataStories;

  return (
    <section id="labs" className="band band-void" aria-labelledby="labs-title">
      <div className="shell">
        <div className="section-bar">
          <div>
            <h2 id="labs-title" className="section-heading">
              Methods that travel. Public data read honestly.
            </h2>
            <p className="section-sub">
              Statistical frameworks built on crop research and re-tested across open global datasets, with full code and interactive visual guides.
            </p>
          </div>
          <div className="arch-tabs" role="tablist" aria-label="Switch between Methods and Open Data">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "methods"}
              onClick={() => setMode("methods")}
              className={`arch-tab ${mode === "methods" ? "active" : ""}`}
            >
              Methods ({methods.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "data"}
              onClick={() => setMode("data")}
              className={`arch-tab ${mode === "data" ? "active" : ""}`}
            >
              Open Data ({dataStories.length})
            </button>
          </div>
        </div>

        <div className="grid border-l border-t border-rule lg:grid-cols-6">
          {items.map((item, idx) => {
            const isWide = idx === 0;
            const isMethod = mode === "methods";
            const href = isMethod ? `/methods/${item.slug}` : `/data/${item.slug}`;
            const imgSrc =
              (isMethod && METHOD_CHARTS[item.slug]) ||
              item.visualSummary ||
              item.image ||
              "/images/photos/field-notes-of-a-park-scientist-1920.jpg";
            const metaLabel = isMethod
              ? (item as MethodPostMeta).method || "Statistical Method"
              : (item as DataPostMeta).source || "Public Dataset";

            const spanClass = isWide
              ? "lg:col-span-6 lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]"
              : isMethod
                ? "lg:col-span-2"
                : "lg:col-span-3";

            return (
              <Link
                key={item.slug}
                href={href}
                className={`group flex flex-col border-b border-r border-rule bg-paper-2 no-underline transition-colors hover:bg-[#191d24] ${spanClass}`}
              >
                <div
                  className={`relative min-h-[250px] overflow-hidden border-b border-rule ${
                    isWide ? "lg:border-b-0 lg:border-r" : ""
                  } ${isMethod ? "flex items-center justify-center bg-[#0d0f13] p-4" : "bg-paper"}`}
                >
                  {isMethod ? (
                    <div className="relative aspect-[16/10] w-full bg-[var(--cream-paper)] p-2">
                      <Image
                        src={imgSrc}
                        alt={item.title}
                        fill
                        loading="eager"
                        sizes={isWide ? "(max-width: 1024px) 100vw, 700px" : "(max-width: 1024px) 100vw, 420px"}
                        className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <Image
                      src={imgSrc}
                      alt={item.title}
                      fill
                      loading="eager"
                      sizes={isWide ? "(max-width: 1024px) 100vw, 700px" : "(max-width: 1024px) 100vw, 560px"}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-center gap-3 p-6 sm:p-7">
                  <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-accent">
                    {metaLabel} · {item.readingTime}
                  </span>
                  <h3 className="text-[clamp(1.25rem,1.9vw,1.65rem)] font-bold leading-snug tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-ink-2">
                    {item.description}
                  </p>
                  <span className="mt-auto pt-2 font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-ink group-hover:text-accent">
                    {item.slug === "causal-mediation"
                      ? "Open Interactive Method & Video →"
                      : "Inspect Full Report →"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
