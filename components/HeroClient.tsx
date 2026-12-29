import Image from "next/image";
import { personal } from "@/profile/personal";
import { bookChapters, publications } from "@/profile/publications";

const publishedArticleCount = publications.filter(
  (p) => p.venue !== "In Preparation"
).length;
const totalPublished = publishedArticleCount + bookChapters.length;

const ledgerMetrics = [
  {
    idx: "01",
    value: String(totalPublished),
    unit: "+",
    label: `Peer-reviewed works (${publishedArticleCount} articles, ${bookChapters.length} chapters)`,
  },
  {
    idx: "02",
    value: "327",
    unit: "",
    label: "Commercial vineyard RNA-seq libraries",
  },
  {
    idx: "03",
    value: "1.3",
    unit: "B+",
    label: "Sequencing reads processed via Snakemake",
  },
  {
    idx: "04",
    value: "2.29",
    unit: "×",
    label: "Stronger candidate marker signal in GRBV",
  },
];

const credentials = [
  {
    label: "Current",
    value: "Research Fellow, Infinity Fellowship · MOVE Fellow, Handshake AI",
  },
  {
    label: "Postdoc",
    value: "University of California, Davis (2023 to 2026) — Grapevine Red Blotch Virus multi-omics",
  },
  {
    label: "Doctorate",
    value: "Ph.D. in Plant Pathology & Computational Biology, Banaras Hindu University (M.Sc. Gold Medalist)",
  },
  {
    label: "Leadership",
    value: "Scientific Leadership Program, Lawrence Berkeley National Laboratory (2025)",
  },
];

const profileLinks = [
  { label: "Scholar", href: personal.social.googleScholar },
  { label: "GitHub", href: personal.social.github },
  { label: "LinkedIn", href: personal.social.linkedin },
  { label: "ORCID", href: personal.social.orcid },
];

export default function HeroClient() {
  return (
    <>
      {/* 1. Opening Darkroom Cinema Split + Macro Vineyard Plate */}
      <section
        id="about"
        className="guided-scroll-section relative flex min-h-[min(100dvh,860px)] flex-col justify-between overflow-hidden bg-paper pt-[calc(60px+clamp(32px,5vh,64px))]"
      >
        <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
          <div className="absolute right-0 top-0 h-full w-full lg:w-[60%]">
            <Image
              src="/images/photos/ripe-zinfandel-grapes-in-dry-creek-valley-8958-1920.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-[40%_34%] opacity-55 brightness-[0.82] contrast-[1.06] saturate-[0.86] lg:opacity-100"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #0a0b0d 0%, #0a0b0d 38%, rgba(10,11,13,0.86) 53%, rgba(10,11,13,0.24) 78%, rgba(10,11,13,0.52) 100%), linear-gradient(180deg, rgba(10,11,13,0.62) 0%, transparent 24%, transparent 66%, #0a0b0d 100%)",
            }}
          />
        </div>

        <div className="shell relative z-[3] my-auto py-8 sm:py-12">
          <div className="max-w-[780px]">
            <div className="hero-coord">
              Plant Pathology · Molecular Diagnostics · Multi-Omics
            </div>
            <h1 className="mt-5 font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
              From vineyard biology
              <br />
              to validated crop models.
            </h1>
            <p className="mt-5 max-w-[48ch] text-[clamp(1rem,1.3vw,1.15rem)] leading-[1.6] text-ink-2">
              Plant scientist and computational biologist uniting field sampling, digital PCR assays, and reproducible pipelines into decision-ready ag-bio R&amp;D.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#programs" className="btn-primary">
                <span>Explore Research</span>
                <span aria-hidden="true">→</span>
              </a>
              <a href="#software" className="btn-frame">
                <span>▸ Watch RNASeq v3.0</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Numbered Specimen Ledger */}
        <div className="relative z-[3] border-t border-rule bg-[#0a0b0d]/80 backdrop-blur-md">
          <div className="shell grid sm:grid-cols-2 lg:grid-cols-4">
            {ledgerMetrics.map((m, i) => (
              <div
                key={m.idx}
                className={`border-b border-rule py-5 ${
                  i % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:pl-6"
                } ${i >= 2 ? "sm:border-b-0" : ""} lg:border-b-0 lg:border-l-0 lg:border-r lg:pr-6 ${
                  i > 0 ? "lg:pl-6" : "lg:pl-0"
                } last:border-b-0 lg:last:border-r-0 lg:last:pr-0`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="num text-[clamp(1.65rem,2.2vw,2.15rem)] font-extrabold leading-none tracking-[-0.03em] text-ink">
                    {m.value}
                    {m.unit && <span className="text-accent">{m.unit}</span>}
                  </div>
                  <span className="font-mono text-[11px] text-muted">{m.idx}</span>
                </div>
                <p className="mt-2 text-[13px] text-ink-2">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Executive Studio Portrait & Scientific Dossier */}
      <section aria-labelledby="profile-title" className="band band-surface">
        <div className="shell grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16 xl:gap-20">
          <figure className="border border-[var(--color-rule-strong)] bg-paper-3 p-2.5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper">
              <Image
                src="/images/headshot-1.jpg"
                alt="Prem Pratap Singh, Ph.D."
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-[50%_15%] contrast-[1.03]"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between gap-3 border-t border-rule px-1 pb-0.5 pt-3 font-mono text-[12px] text-muted">
              <span>FIG. 00 — PREM PRATAP SINGH, PH.D.</span>
              <span>DAVIS, CA</span>
            </figcaption>
          </figure>

          <div>
            <h2 id="profile-title" className="section-heading">
              One scientist across the field, the bench, and the code.
            </h2>
            <p className="section-sub">
              Nothing is lost between teams when the same scientist designs the sampling plan, runs the digital PCR and sequencing libraries, and writes the statistical model. Following three years leading CDFA- and USDA-funded grapevine virology research at UC Davis, my focus is advancing agricultural R&amp;D and scientific AI.
            </p>

            <dl className="mt-8 border-t border-rule">
              {credentials.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-x-6 gap-y-1.5 border-b border-rule py-4 sm:grid-cols-[145px_minmax(0,1fr)]"
                >
                  <dt className="pt-0.5 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-[15px] text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {profileLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-rule px-3.5 py-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.04em] text-ink-2 no-underline transition-colors hover:border-accent hover:bg-[var(--accent-dim)] hover:text-ink"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
