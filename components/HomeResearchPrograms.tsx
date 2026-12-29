"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type ProgramKey = "postdoc" | "phd";

type Chapter = {
  num: string;
  q: string;
  plain: string;
  blocks: Array<{ tag: string; text: string }>;
  figures: Array<{ src: string; caption: string }>;
};

const PROGRAMS: Record<ProgramKey, { label: string; meta: string; href: string; chapters: Chapter[] }> = {
  postdoc: {
    label: "UC Davis Postdoc",
    meta: "UC DAVIS POSTDOC · 2023 TO 2026",
    href: "/research/postdoc",
    chapters: [
      {
        num: "01",
        q: "Does Grapevine Red Blotch Virus build up as grapes ripen?",
        plain:
          "Built a TaqMan digital PCR assay to count viral genome copies across four ripening stages over two growing seasons in commercial Merlot vines.",
        blocks: [
          { tag: "Built", text: "TaqMan digital PCR assay quantifying viral copies directly from leaf petioles." },
          { tag: "Tested", text: "128 samples in 2021 and 144 samples in 2022 across pre-véraison through harvest." },
          { tag: "Found", text: "In 2021, viral load climbed steadily through ripening (p < 0.05) across every infection-age cohort." },
          { tag: "Published", text: "Archives of Virology (2026) — 10.1007/s00705-026-06634-0." },
        ],
        figures: [
          { src: "/research/postdoc/study-design.png", caption: "FIG. 1 · Study design across ripening stages, infection cohorts, and two seasons." },
          { src: "/research/postdoc/titer-trends.png", caption: "FIG. 4 · Viral load climbing from pre-véraison to harvest in 2021." },
        ],
      },
      {
        num: "02",
        q: "Why did that seasonal buildup disappear in 2022?",
        plain:
          "Aligning hourly vineyard temperature records against every sampling date revealed repeated extreme heat spikes above 35°C during 2022.",
        blocks: [
          { tag: "Built", text: "Daily temperature maxima and hours-above-35°C curves aligned directly to sampling dates." },
          { tag: "Found", text: "Repeated heat spikes above 30 to 35°C flattened the seasonal progression in virus titer." },
          { tag: "Limits", text: "Timing aligns with heat-induced RNA silencing in prior literature; direct silencing mechanism was not tested here." },
          { tag: "Impact", text: "Demonstrates why vineyard diagnostic schedules must account for seasonal thermal stress." },
        ],
        figures: [
          { src: "/research/postdoc/temperature.png", caption: "FIG. 5 · Daily highs and hours above 35°C aligned with sampling days (2021 vs 2022)." },
          { src: "/research/postdoc/titer-by-stage.png", caption: "FIG. 2 · Viral titer comparison by ripening stage across both seasons." },
        ],
      },
      {
        num: "03",
        q: "Why is red blotch 2.6× more damaging in a hot season?",
        plain:
          "Integrating 327 RNA-seq libraries with berry metabolomics and causal mediation shows the virus blocks the vine's normal heat-stress defense.",
        blocks: [
          { tag: "Built", text: "Snakemake pipeline across 327 RNA-seq libraries paired with SPME-GC-MS and UHPLC-QTOF-MS." },
          { tag: "Found", text: "Infected vines lost ~4 Brix in a cool season vs ~10 in a hot season (2.6× greater loss)." },
          { tag: "Tested", text: "Causal mediation estimates 61.8% of the MBF1c heat-gene shift runs through virus load across 39 mediator genes." },
          { tag: "Status", text: "Transcriptomics manuscripts in preparation; reproducible analysis code live on GitHub." },
        ],
        figures: [
          { src: "/methods/causal-mediation/proportion_mediated.png", caption: "FIG. M1 · Causal mediation splitting direct thermal effects from virus-mediated gene expression." },
          { src: "/methods/causal-mediation/two_pathways.png", caption: "FIG. M2 · Direct vs mediated biological pathways tested across crop systems." },
        ],
      },
    ],
  },
  phd: {
    label: "BHU Doctorate",
    meta: "BANARAS HINDU UNIVERSITY · PHD 2017 TO 2023",
    href: "/research",
    chapters: [
      {
        num: "01",
        q: "Which plant oils stop aflatoxin-producing mold?",
        plain:
          "Screened hydro-distilled essential oils across five plant families against toxigenic Aspergillus flavus. Ginger, ajwain, and Indian borage led the screen.",
        blocks: [
          { tag: "Built", text: "GC-MS chemical profiles identifying verbenol (52% ginger), thymol (46% borage), and γ-terpinene (39% ajwain)." },
          { tag: "Tested", text: "Antifungal and antibacterial efficacy against Aspergillus flavus and four food-borne pathogens." },
          { tag: "Published", text: "Scientific Reports (2021), Food Chem Toxicol (2023), and Food Chemistry (2024)." },
          { tag: "Next", text: "Replaced trial-and-error mixing with formal statistical mixture optimization." },
        ],
        figures: [
          { src: "/research/phd/ztc-plants.png", caption: "THESIS FIG. 4.1 · Ginger, Indian borage, and ajwain source plants." },
          { src: "/research/papers/ginger-scirep-2021.png", caption: "SCI. REP. (2021) FIG. 2 · Oil chemistry, mold inhibition, and membrane damage." },
        ],
      },
      {
        num: "02",
        q: "How do ten experiments find the optimal three-oil blend?",
        plain:
          "An augmented simplex-centroid mixture design mapped the full blend space, achieving a 94.7% model fit and uncovering the 1:4:1 winning ratio.",
        blocks: [
          { tag: "Built", text: "Special cubic response-surface model over ginger, ajwain, and Indian borage oils." },
          { tag: "Found", text: "1:4:1 blend (ZTC) blocked mold at 0.6 µl/ml and aflatoxin B1 at 0.3 µl/ml (p = 0.0083)." },
          { tag: "Mechanism", text: "Depletes membrane ergosterol, leaks ions, collapses mitochondrial potential, and stalls ATP." },
          { tag: "Published", text: "International Journal of Food Microbiology (2026)." },
        ],
        figures: [
          { src: "/research/phd/mixture-design.png", caption: "THESIS FIG. 5.1 · Simplex-centroid mixture triangle and response surface." },
          { src: "/research/phd/mechanism-assays.png", caption: "THESIS FIG. 6.2 · Ergosterol loss, ion leakage, and mitochondrial collapse." },
        ],
      },
      {
        num: "03",
        q: "Which genes does it hit, and can nano-coating extend stability?",
        plain:
          "Combined 3D protein docking, Amber MD, RNA-seq (4,515 changed genes), and chitosan-cinnamic acid nanogels to extend shelf protection past 60 days.",
        blocks: [
          { tag: "Omics", text: "4,515 mold genes shifted (2,125 up, 2,390 down), shutting down aflatoxin biosynthesis clusters." },
          { tag: "Formulation", text: "EDC-crosslinked chitosan nanogels characterized by DLS, zeta potential, FTIR, and XRD." },
          { tag: "Found", text: "Nano-coating cut aflatoxin-blocking dose by 33% (0.2 vs 0.3 µl/ml) and extended protection past 60 days." },
          { tag: "Limits", text: "Binding energies are model predictions; storage efficacy evaluated in lab and grain models." },
        ],
        figures: [
          { src: "/research/phd/docking.png", caption: "THESIS FIG. 6.10 · Verbenol docked into aflatoxin enzymes Nor-1, Omt-1, and Vbs." },
          { src: "/research/phd/rnaseq.png", caption: "THESIS FIG. 6.22 · RNA-seq volcano plot and 4,515 differentially expressed genes." },
        ],
      },
    ],
  },
};

export default function HomeResearchPrograms() {
  const [arc, setArc] = useState<ProgramKey>("postdoc");
  const [chapterIdx, setChapterIdx] = useState(0);
  const [lightbox, setLightbox] = useState<{ src: string; title: string; caption: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox]);

  const program = PROGRAMS[arc];
  const chapter = program.chapters[chapterIdx];

  return (
    <section id="programs" className="band band-void" aria-labelledby="programs-title">
      <div className="shell">
        <div className="section-bar">
          <div>
            <h2 id="programs-title" className="section-heading">
              Two flagship research programs.
            </h2>
            <p className="section-sub">
              Inspect the exact experimental questions, laboratory assays, statistical limits, and published figures from UC Davis and Banaras Hindu University.
            </p>
          </div>
          <div className="arch-tabs" role="tablist" aria-label="Select research program">
            {(["postdoc", "phd"] as ProgramKey[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={arc === key}
                onClick={() => {
                  setArc(key);
                  setChapterIdx(0);
                }}
                className={`arch-tab ${arc === key ? "active" : ""}`}
              >
                {PROGRAMS[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid border border-rule bg-paper-2 lg:grid-cols-[330px_minmax(0,1fr)]">
          <div className="border-b border-rule lg:border-b-0 lg:border-r" role="tablist">
            {program.chapters.map((ch, idx) => {
              const active = idx === chapterIdx;
              return (
                <button
                  key={ch.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChapterIdx(idx)}
                  className={`w-full border-b border-rule border-l-2 px-5 py-5 text-left transition-colors last:border-b-0 ${
                    active
                      ? "border-l-accent bg-paper-3"
                      : "border-l-transparent bg-transparent hover:bg-paper-3/50"
                  }`}
                >
                  <div className={`font-mono text-[11.5px] ${active ? "text-accent" : "text-muted"}`}>
                    CHAPTER {ch.num}
                  </div>
                  <div className={`mt-1.5 text-[15px] font-semibold leading-snug ${active ? "text-ink" : "text-ink-2"}`}>
                    {ch.q}
                  </div>
                </button>
              );
            })}
            <div className="border-t border-rule px-5 py-4">
              <Link
                href={program.href}
                className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-accent no-underline hover:underline"
              >
                Open full {program.label} page →
              </Link>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-9">
            <div className="font-mono text-[12px] tracking-[0.08em] text-accent">
              {program.meta} · CHAPTER {chapter.num}
            </div>
            <h3 className="mt-2.5 text-[clamp(1.45rem,2.3vw,2rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
              {chapter.q}
            </h3>
            <p className="mt-3 max-w-[62ch] text-[15.5px] leading-relaxed text-ink-2">
              {chapter.plain}
            </p>

            <div className="mt-6 grid border border-rule sm:grid-cols-2">
              {chapter.blocks.map((block, bi) => (
                <div
                  key={block.tag}
                  className={`border-rule bg-paper-3 p-4 sm:p-5 ${
                    bi % 2 === 0 ? "sm:border-r" : ""
                  } ${bi < 2 ? "border-b" : bi === 2 ? "border-b sm:border-b-0" : ""}`}
                >
                  <div className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-accent">
                    {block.tag}
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">
                    {block.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {chapter.figures.map((fig) => (
                <figure
                  key={fig.src}
                  onClick={() => setLightbox({ src: fig.src, title: chapter.q, caption: fig.caption })}
                  className="cursor-zoom-in border border-rule bg-paper p-2.5 transition-colors hover:border-accent"
                >
                  <div className="relative aspect-[16/11] w-full bg-[var(--cream-paper)] p-2">
                    <Image
                      src={fig.src}
                      alt={fig.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-contain p-2"
                    />
                  </div>
                  <figcaption className="mt-2.5 font-mono text-[12px] leading-snug text-muted">
                    {fig.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[400] grid place-items-center bg-black/85 p-5 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] w-[min(900px,100%)] overflow-y-auto border border-[var(--color-rule-strong)] bg-paper-2 p-6 sm:p-8"
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-rule pb-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
                  Published Figure · Full Resolution
                </div>
                <h3 className="mt-1 text-xl font-bold text-ink">{lightbox.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="flex size-9 shrink-0 items-center justify-center border border-[var(--color-rule-strong)] text-ink hover:bg-ink hover:text-paper"
                aria-label="Close figure"
              >
                ✕
              </button>
            </div>
            <div className="border border-rule bg-[var(--cream-paper)] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="mx-auto max-h-[66dvh] w-full object-contain"
              />
            </div>
            <p className="mt-3 font-mono text-xs text-ink-2">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
