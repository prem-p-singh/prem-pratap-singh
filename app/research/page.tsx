import type { Metadata } from "next";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { publications } from "@/profile/publications";
import ChapterRail from "./ChapterRail";
import {
  ChapterSection,
  PaperRows,
  PartHeader,
  PHD_DATA_PAPERS,
  figIn,
  paperLink,
  type Chapter,
  type Figure,
  type Part,
} from "./shared";

export const metadata: Metadata = {
  title: "PhD Research, Explained",
  description:
    "My PhD in plain language: a blend of three plant oils that stops a toxin-making mould, how it works, and a nano-coating that makes it last.",
  alternates: { canonical: "https://www.prempsingh.com/research" },
};

const fig = figIn("phd");

const phdChapters: Chapter[] = [
  {
    id: "plants",
    question: "Which kitchen plants carry oils strong enough to stop the mould?",
    plain:
      "Ginger, ajwain and Indian borage are cooking and folk-medicine plants in India. I screened oils from five plant families and these three came out on top.",
    blocks: [
      { tag: "Built", text: "Hydro-distilled oils (Clevenger apparatus) from each plant and read their chemistry by GC-MS." },
      {
        tag: "Found",
        text: "Each oil is led by a different molecule: verbenol in ginger (52%), thymol in Indian borage (46%), and γ-terpinene in ajwain (39%).",
      },
      {
        tag: "Tested",
        text: "Each oil alone against Aspergillus flavus, the mould that makes aflatoxin B1, and against four food-borne bacteria.",
      },
    ],
    figures: [fig("ztc-plants", 1239, 442, "Drawings of ginger, Indian borage and ajwain", "Thesis Fig. 4.1", "The three plants: ginger, Indian borage and ajwain.")],
    methods: ["Hydro-distillation", "GC-MS", "MIC assays"],
    papers: [
      { label: "Ginger oil, Scientific Reports 2021", href: "https://doi.org/10.1038/s41598-021-86253-8" },
      { label: "Indian borage oil, Food Chem Toxicol 2023", href: "https://doi.org/10.1016/j.fct.2023.114111" },
      { label: "Ajwain oil, Food Chemistry 2024", href: "https://doi.org/10.1016/j.foodchem.2024.138502" },
    ],
  },
  {
    id: "blend",
    question: "Is a blend better than any single oil, and in what ratio?",
    plain:
      "Instead of guessing ratios, I let a statistical design pick which mixtures to test, then fit a model to find the strongest one.",
    blocks: [
      { tag: "Built", text: "An augmented simplex-centroid mixture design over the three oils, with a fitted response surface." },
      {
        tag: "Found",
        text: "Ginger : ajwain : borage at 1 : 4 : 1 (called ZTC) gave the lowest inhibitory dose of every single, paired and triple mix. The model fit was significant (p = 0.0083) with no lack of fit.",
      },
      {
        tag: "Tested",
        text: "ZTC stopped mould growth at 0.6 µl/ml and blocked aflatoxin B1 at 0.3 µl/ml. Against bacteria it worked from 0.08 to 0.70 µl/ml.",
      },
    ],
    figures: [
      fig("mixture-design", 1245, 1139, "Mixture design triangle and response surface for the three oils", "Thesis Fig. 5.1", "Each point in the triangle is a different mix of the three oils. Colour shows the dose needed to stop the mould, from blue (low) to red (high). The model used this surface to pick the 1 : 4 : 1 mix."),
      fig("antifungal-efficacy", 1217, 1203, "Bar charts of mould growth and aflatoxin inhibition for each oil and the blend", "Thesis Fig. 5.4", "Higher doses block more mould growth (orange) and more aflatoxin (green). The blend reaches full blocking at a lower dose than any single oil."),
    ],
    methods: ["Mixture design", "Response surface modelling", "Design-Expert"],
    papers: [{ label: "Int J Food Microbiology 2026", href: "https://doi.org/10.1016/j.ijfoodmicro.2026.111632" }],
  },
  {
    id: "mechanism",
    question: "What does the blend actually do to the mould cell?",
    plain:
      "A dose that works is not enough for a regulator or a food company. They want to know how it works. I followed the damage step by step, from the outer membrane to energy production.",
    blocks: [
      {
        tag: "Tested",
        text: "Ergosterol in the membrane, leakage of calcium, potassium and magnesium, mitochondrial membrane potential, ATPase activity, antioxidant enzymes, and which sugars the cell could still use.",
      },
      {
        tag: "Found",
        text: "The blend lowers ergosterol, so the membrane leaks ions. The mitochondria then lose their charge, ATP production drops, and glycolysis, the pentose phosphate pathway and the TCA cycle stall.",
      },
    ],
    figures: [
      fig("mechanism-assays", 1183, 1498, "Five bar charts showing dose-dependent membrane and energy damage in the mould", "Thesis Fig. 6.2", "As the dose rises, membrane ergosterol falls, ions leak out, the mitochondria lose charge, ATPase activity drops and cell contents spill out (panels a to e)."),
      fig("mechanism-summary", 1967, 855, "Schematic comparing a normal aflatoxin-producing cell with a damaged cell", "Thesis Fig. 8.2 (schematic)", "A summary drawing, not data: a healthy, toxin-making cell (left) beside a cell treated with the blend (right)."),
    ],
    methods: ["Ergosterol assay", "Ion leakage (AAS)", "Rh123 MMP", "ATPase", "SOD / CAT / GR"],
    papers: [{ label: "Int J Food Microbiology 2026", href: "https://doi.org/10.1016/j.ijfoodmicro.2026.111632" }],
  },
  {
    id: "molecules",
    question: "Which genes and proteins does it hit?",
    plain:
      "I moved from the cell to its molecules: first by predicting where the oil compounds bind, then by reading which genes the mould switched on or off.",
    blocks: [
      {
        tag: "Built",
        text: "3D models of three enzymes on the aflatoxin pathway (Nor-1, Omt-1, Vbs), docking of the main oil compounds, and molecular dynamics runs to check the poses hold.",
      },
      {
        tag: "Tested",
        text: "RNA-seq of treated and untreated mould, three replicates each, with qRT-PCR to confirm selected genes.",
      },
      {
        tag: "Found",
        text: "4,515 genes changed: 2,125 up and 2,390 down. The changes match the cell-level damage and the shutdown of aflatoxin genes.",
      },
      {
        tag: "Limits",
        text: "Docking and molecular dynamics predict binding; they do not measure it. The binding energies shown are model outputs.",
      },
    ],
    figures: [
      fig("docking", 1960, 1084, "Predicted binding of verbenol to the Nor-1, Omt-1 and Vbs enzymes", "Thesis Fig. 6.10", "Computer models of verbenol, from ginger oil, sitting in three aflatoxin enzymes. A lower binding energy means a tighter predicted fit."),
      fig("rnaseq", 1445, 1112, "RNA quality table, volcano plot, and counts of up- and down-regulated genes", "Thesis Fig. 6.22", "RNA quality for each sample (a), then the result: 4,515 mould genes changed after treatment, 2,125 up and 2,390 down (b, c)."),
    ],
    methods: ["Homology modelling", "AutoDock", "Amber MD", "RNA-seq", "GO / KEGG / MapMan", "qRT-PCR"],
    papers: [
      { label: "Docking approach, Scientific Reports 2021", href: "https://doi.org/10.1038/s41598-021-86253-8" },
      { label: "Transcriptome, Int J Food Microbiology 2026", href: "https://doi.org/10.1016/j.ijfoodmicro.2026.111632" },
    ],
  },
  {
    id: "nano",
    question: "Can a coating make the blend last longer and work at a lower dose?",
    plain:
      "Plant oils evaporate and break down in air, which is why few reach the market. I packed the blend inside chitosan, a sugar polymer from crab shells, with cinnamic acid linked on by EDC chemistry.",
    blocks: [
      { tag: "Built", text: "Chitosan–cinnamic acid nanogels loaded with ZTC (Ne-ZTC), checked by particle size, zeta potential, FTIR, XRD and release over time." },
      {
        tag: "Found",
        text: "The coated blend worked at lower doses: mould at 0.4 µl/ml (vs 0.6), aflatoxin at 0.2 µl/ml (vs 0.3), and bacteria from 0.06 µl/ml (vs 0.08).",
      },
      {
        tag: "Limits",
        text: "These tests ran in lab media and a food model, not in commercial grain storage.",
      },
    ],
    figures: [
      fig("nanogel-synthesis", 1286, 226, "Diagram of oil droplets trapped inside a chitosan nanogel", "Thesis Fig. 7.1 (schematic)", "How the coating works, drawn as a diagram: chitosan forms a cage and the oil blend is trapped inside."),
      fig("free-vs-nano", 1247, 1413, "Bar charts comparing free and nanoencapsulated blend against mould, aflatoxin and bacteria", "Thesis Fig. 7.4", "The coated blend (right) reaches full blocking at lower doses than the free blend (left), against the mould, its toxin and bacteria."),
    ],
    methods: ["EDC cross-linking", "DLS / zeta", "FTIR", "XRD", "Release kinetics"],
    papers: [{ label: "Int J Biological Macromolecules 2023", href: "https://doi.org/10.1016/j.ijbiomac.2023.123684" }],
  },
];


type FeaturedPaper = { image: Figure; journal: string; year: number; role: string; plain: string; href: string };

const paperFig = (name: string, width: number, height: number, alt: string, label: string): Figure => ({
  src: `/research/papers/${name}.png`,
  width,
  height,
  alt,
  label,
});

const featuredPapers: FeaturedPaper[] = [
  {
    image: paperFig("ginger-scirep-2021", 1600, 1052, "Ginger oil chemistry, mould inhibition and membrane damage charts", "Figure 2 of the published paper (CC BY 4.0)"),
    journal: "Scientific Reports",
    year: 2021,
    role: "First author",
    plain: "Verbenol-rich ginger oil stops the mould and its aflatoxin. Docking and dynamics suggest it acts on three aflatoxin enzymes at once.",
    href: "https://doi.org/10.1038/s41598-021-86253-8",
  },
  {
    image: paperFig("borage-fct-2023", 1335, 1600, "Graphical abstract: Indian borage oil tested against bacteria and fungus with lab and computer methods", "Graphical abstract, author's file"),
    journal: "Food and Chemical Toxicology",
    year: 2023,
    role: "First author",
    plain: "Indian borage oil against four food-borne bacteria and Aspergillus flavus, with lab assays and computer models to explain how it works.",
    href: "https://doi.org/10.1016/j.fct.2023.114111",
  },
  {
    image: paperFig("ajwain-foodchem-2024", 1548, 1097, "Bar chart: mould growth and aflatoxin inhibition rising with ajwain oil dose", "Figure 3, author's file"),
    journal: "Food Chemistry",
    year: 2024,
    role: "First author",
    plain: "Ajwain oil stopped both mould growth and aflatoxin at 0.5 µl/ml, and was then tested on stored sorghum grain.",
    href: "https://doi.org/10.1016/j.foodchem.2024.138502",
  },
  {
    image: paperFig("callistemon-fac-2020", 1600, 1000, "Graphical abstract: bottlebrush oil loaded in chitosan nanoparticles and tested against the mould", "Graphical abstract, author's file"),
    journal: "Food Additives & Contaminants: Part A",
    year: 2020,
    role: "First author",
    plain: "Bottlebrush (Callistemon) oil packed into a chitosan nanogel, then checked for how well and how it blocks the mould.",
    href: "https://doi.org/10.1080/19440049.2020.1775310",
  },
  {
    image: paperFig("fennel-carbpol-2020", 1600, 800, "Graphical abstract: fennel oil chitosan nanocomposite and its effects on the mould", "Graphical abstract, author's file"),
    journal: "Carbohydrate Polymers",
    year: 2020,
    role: "Co-author",
    plain: "Fennel oil in a chitosan nanocomposite against the mould and aflatoxin, and its effect on the nutrition of stored sorghum.",
    href: "https://doi.org/10.1016/j.carbpol.2020.116050",
  },
];

const phdPapers = publications
  .filter((p) => p.type === "journal" && ((p.year >= 2018 && p.year <= 2024) || PHD_DATA_PAPERS.has(paperLink(p) ?? "")))
  .sort((a, b) => b.year - a.year);
const paperGroups = [
  { title: "Plant oils, moulds and toxins", items: phdPapers.filter((p) => p.authors.includes("B. Prakash")) },
  { title: "Other collaborations", items: phdPapers.filter((p) => !p.authors.includes("B. Prakash")) },
];

const phd: Part = {
    id: "phd",
    kicker: "PhD · Banaras Hindu University · 2017 to 2023",
    title: "Stopping a toxin-making mould with a blend of plant oils",
    lead: (
      <>
        A mould called <em>Aspergillus flavus</em> grows on stored grain, peanuts and spices and makes aflatoxin B1, a
        cause of liver cancer. Most fixes are synthetic chemicals. My PhD asked whether oils from three common Indian
        plants could do the job, how they work, and whether a nano-coating makes them practical.
      </>
    ),
    stats: [
      { value: "3", label: "plant oils combined" },
      { value: "1 : 4 : 1", label: "best ratio, found by model" },
      { value: "4,515", label: "mould genes changed" },
      { value: "33%", label: "less oil needed to block aflatoxin once coated" },
    ],
    chapters: phdChapters,
    photo: {
      src: "/images/photos/csiro-scienceimage-11401-csiro-researcher-with-pipette-1280.jpg",
      alt: "A gloved hand holding a pipette in a dim laboratory",
      position: "object-cover object-[50%_35%]",
    },
  };

export default function PhdResearchPage() {
  return (
    <div className="min-h-screen pt-16">
      <PartHeader
        part={phd}
        after={
          <p className="mt-6 text-sm text-muted-foreground">
            Then <a href="#papers" className="text-foreground underline">the {phdPapers.length} papers from the PhD years</a>, with figures.
          </p>
        }
      />
      <ChapterRail items={phd.chapters.map((c) => ({ id: c.id, label: c.question }))} />
      {phd.chapters.map((c, i) => (
        <ChapterSection key={c.id} chapter={c} index={i} />
      ))}
      <section id="papers" aria-labelledby="papers-title" className="guided-scroll-section">
        <div className="shell py-[var(--section-gap-s)]">
          <div className="room-title">
            <h2 id="papers-title">The papers behind it</h2>
            <p>
              The thesis drew on a run of papers. These five show the work at a glance, in figures from the papers
              themselves. The full list of {phdPapers.length} journal articles is folded below.
            </p>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {featuredPapers.map((p, i) => (
              <li key={p.href} className={`flex flex-col ${i === 0 ? "md:col-span-2" : ""}`}>
                {/* One frame height for every card, so a tall figure and a wide one line up. */}
                <div className="photo-frame bg-[var(--cream-paper)] p-4 sm:p-6">
                  <div className={`relative ${i === 0 ? "h-80 sm:h-[28rem]" : "h-72 sm:h-80"}`}>
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes={i === 0 ? "(min-width: 768px) 90vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
                      className="object-contain"
                    />
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted">
                  {p.journal} · {p.year} · {p.role} · {p.image.label}
                </p>
                <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-foreground">{p.plain}</p>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-3 self-start text-sm text-foreground underline">
                  Read the paper
                </a>
              </li>
            ))}
          </ul>

          {/* The full list folds away, as the homepage archive does; the five above stay open. */}
          <details className="group mt-[var(--section-gap-s)]">
            <summary className="cursor-pointer list-none marker:content-none">
              <span className="flex items-center justify-between gap-4 border-y border-rule py-5">
                <span>
                  <span className="font-display text-[length:var(--text-title)] text-foreground underline decoration-accent decoration-1 underline-offset-4">
                    All {phdPapers.length} journal articles from the PhD years
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {paperGroups.map((g) => `${g.title} (${g.items.length})`).join(" · ")}
                  </span>
                </span>
                <ChevronDown className="size-5 shrink-0 text-muted-foreground group-open:hidden" aria-hidden="true" />
                <ChevronUp className="hidden size-5 shrink-0 text-muted-foreground group-open:block" aria-hidden="true" />
              </span>
            </summary>
            {paperGroups.map((g) => (
              <div key={g.title} className="mt-10">
                <h3 className="text-[length:var(--text-2xl)]">
                  {g.title} <span className="text-muted">({g.items.length})</span>
                </h3>
                <PaperRows items={g.items} />
              </div>
            ))}
          </details>
        </div>
      </section>
    </div>
  );
}
