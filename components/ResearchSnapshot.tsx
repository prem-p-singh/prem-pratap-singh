"use client";

import { useState } from "react";
import { skills } from "@/profile/personal";

const domainDescriptions: Record<string, string> = {
  "Molecular Diagnostics & Assay Development":
    "Quantitative detection assays validated from standard curves to commercial vineyard sampling.",
  "Molecular Biology":
    "Core wet-lab bench techniques supporting protein and nucleic-acid characterization.",
  "NGS Workflow & Library Preparation":
    "End-to-end sequencing pipelines handling hundreds of field plant tissues cleanly.",
  "Computational Biology & Software Engineering":
    "Reproducible, container-locked analysis code built for Linux and HPC clusters.",
  "Bioinformatics & Statistical Analysis":
    "Connecting gene expression, multi-omics, and environmental covariates to causal mechanisms.",
  "Analytical Chemistry & Metabolomics":
    "Targeted chemistry linking berry quality and bioactive plant compounds to transcriptional shifts.",
  "Plant Pathology & Disease Biology":
    "Field and postharvest disease systems spanning grapevines, grains, and food-borne molds.",
  "Documentation, Communication & Cross-Functional Work":
    "Translating laboratory and computational work into clear standards and publications.",
};

const totalMethods = skills.reduce((sum, domain) => sum + domain.items.length, 0);

export default function ResearchSnapshot() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = skills[activeIndex] ?? skills[0];

  return (
    <section
      id="capabilities"
      className="band band-surface"
      aria-labelledby="research-snapshot-title"
    >
      <div className="shell">
        <div className="section-bar">
          <div>
            <h2 id="research-snapshot-title" className="section-heading">
              Eight technical domains. {totalMethods} verified methods.
            </h2>
            <p className="section-sub">
              Every assay, instrument, and computational method listed below is backed directly by published manuscripts or open repositories.
            </p>
          </div>
        </div>

        <div
          id="skills"
          className="grid scroll-mt-24 border border-rule bg-paper lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        >
          <div className="border-b border-rule lg:border-b-0 lg:border-r" role="tablist" aria-label="Technical competency domains">
            {skills.map((domain, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={domain.category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-center justify-between gap-4 border-b border-rule border-l-2 px-4 py-4 text-left text-[15px] font-semibold transition-colors last:border-b-0 ${
                    active
                      ? "border-l-accent bg-paper-3 text-ink"
                      : "border-l-transparent bg-transparent text-ink-2 hover:bg-paper-2 hover:text-ink"
                  }`}
                >
                  <span>{domain.category}</span>
                  <span
                    className={`font-mono text-[12.5px] ${
                      active ? "text-accent" : "text-muted"
                    }`}
                  >
                    {String(domain.items.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-paper-3 p-6 sm:p-8 lg:p-9">
            <div className="font-mono text-[12px] tracking-[0.08em] text-accent">
              DOMAIN {String(activeIndex + 1).padStart(2, "0")} · {current.items.length} VERIFIED METHODS
            </div>
            <h3 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-ink">
              {current.category}
            </h3>
            {domainDescriptions[current.category] && (
              <p className="mt-2.5 text-[15px] text-ink-2">
                {domainDescriptions[current.category]}
              </p>
            )}
            <ol className="mt-6 grid border-t border-rule sm:grid-cols-2 sm:gap-x-7">
              {current.items.map((item, mi) => (
                <li
                  key={item}
                  className="flex items-baseline gap-2.5 border-b border-[var(--rule-subtle)] py-2.5 text-[14.5px] text-ink"
                >
                  <span className="font-mono text-[11px] text-muted">
                    {String(mi + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
