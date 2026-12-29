"use client";

import Image from "next/image";
import { useEffect, useState, type KeyboardEvent } from "react";

type Stage = {
  id: string;
  num: string;
  title: string;
  cue: string;
  image: string;
  imageAlt: string;
  evidence: string;
  translation: string;
};

const stages: Stage[] = [
  {
    id: "design",
    num: "01",
    title: "Design the project",
    cue: "Start from the biological question",
    image: "/images/photos/field-notes-of-a-park-scientist-1920.jpg",
    imageAlt: "A field notebook and pencil lying in the grass",
    evidence:
      "Questions, sampling plans, replicate variance, and controls defined before collecting the first sample.",
    translation:
      "Anchor every assay and model directly to the plant trait and management decision that matters.",
  },
  {
    id: "collect",
    num: "02",
    title: "Collect the samples",
    cue: "Observe before measuring",
    image: "/images/photos/aerial-view-landschaft-markgraflerland1-1920.jpg",
    imageAlt: "Curving rows of vines on terraced hills, seen from above",
    evidence:
      "300+ commercial vineyard samples tracked across 10+ California blocks, two seasons, and four ripening stages.",
    translation:
      "Capture real field variability where viral infection and heat stress interact.",
  },
  {
    id: "analyse",
    num: "03",
    title: "Measure and analyse",
    cue: "Let biology guide the model",
    image: "/images/photos/csiro-scienceimage-11401-csiro-researcher-with-pipette-1280.jpg",
    imageAlt: "A gloved hand holding a pipette in a dim laboratory",
    evidence:
      "TaqMan digital PCR, 327 RNA-seq libraries (1.3B+ reads), GC-MS/LC-MS metabolomics, and causal mediation.",
    translation:
      "Separate genuine molecular mechanisms from seasonal noise and confounding effort.",
  },
  {
    id: "improvement",
    num: "04",
    title: "Return to the crop",
    cue: "Evidence should change a decision",
    image: "/images/photos/javier-shows-part-of-the-grape-harvest-in-his-lysekil-vineya-1920.jpg",
    imageAlt: "Two hands holding freshly cut bunches of green grapes in a vineyard",
    evidence:
      "Pre-symptom diagnostic assays, 2.29× stronger candidate breeding markers, and >90% toxin-blocking coatings.",
    translation:
      "Translate verified molecular signals into earlier detection, resilient traits, and lower crop loss.",
  },
];

export default function ResearchPathway() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const active = stages[activeIndex];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const moveWithKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const last = stages.length - 1;
    let next: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = activeIndex === last ? 0 : activeIndex + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = activeIndex === 0 ? last : activeIndex - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    }
    if (next === undefined) return;
    event.preventDefault();
    setAutoPlay(false);
    setActiveIndex(next);
  };

  return (
    <section
      id="how-i-work"
      className="band band-surface"
      aria-labelledby="research-pathway-title"
    >
      <div className="shell">
        <div className="section-bar">
          <div>
            <h2 id="research-pathway-title" className="section-heading">
              Crop improvement is the destination.
            </h2>
            <p className="section-sub">
              I do not begin with a model. I begin with what changed in the plant, carrying controls cleanly from vineyard rows to statistical inference.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className="btn-frame btn-sm"
          >
            {autoPlay ? "Pause" : "Auto-play"}
          </button>
        </div>

        <div className="border border-[var(--color-rule-strong)] bg-paper-3">
          <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden">
            <Image
              key={active.id}
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover brightness-[0.72] contrast-[1.06] saturate-[0.9]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,11,13,0.48) 0%, rgba(10,11,13,0.2) 38%, rgba(10,11,13,0.94) 100%)",
              }}
            />

            <div className="relative z-[2] flex items-center justify-between px-6 py-5 font-mono text-[12px]">
              <span className="font-semibold text-accent">
                STAGE {active.num} / 04
              </span>
              <span className="hidden text-ink-2 sm:inline">
                FIELD → BENCH → CODE → CROP
              </span>
            </div>

            <div className="relative z-[2] grid items-end gap-6 px-6 pb-7 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-11 lg:px-7">
              <div>
                <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink">
                  {active.title}
                </h3>
                <p className="mt-2 text-[15.5px] font-medium text-accent">
                  {active.cue}
                </p>
              </div>

              <div className="grid border border-[var(--color-rule-strong)] bg-[#0a0b0d]/85 sm:grid-cols-2">
                <div className="border-b border-rule p-4 sm:border-b-0 sm:border-r">
                  <div className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-accent">
                    Evidence carried forward
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink">
                    {active.evidence}
                  </p>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-accent">
                    What it changes
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink">
                    {active.translation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Research pathway stages"
            onKeyDown={moveWithKeys}
            className="grid border-t border-[var(--color-rule-strong)] bg-paper md:grid-cols-4"
          >
            {stages.map((st, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIndex(idx);
                  }}
                  className={`relative flex flex-col gap-1 border-b border-rule px-5 py-4 text-left transition-colors md:border-b-0 md:border-r last:border-b-0 md:last:border-r-0 ${
                    selected ? "bg-paper-3" : "bg-transparent hover:bg-paper-2"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] bg-accent transition-transform duration-300 origin-left ${
                      selected ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <span
                    className={`font-mono text-[11.5px] ${
                      selected ? "text-accent" : "text-muted"
                    }`}
                  >
                    {st.num}
                  </span>
                  <span className="text-[14.5px] font-bold text-ink">
                    {st.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
