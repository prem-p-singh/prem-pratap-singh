import type { Metadata } from "next";
import { publications } from "@/profile/publications";
import ChapterRail from "../ChapterRail";
import MediationSketch from "./MediationSketch";
import { ChapterSection, PaperRows, PartHeader, PHD_DATA_PAPERS, figIn, paperLink, type Chapter, type Part } from "../shared";

export const metadata: Metadata = {
  title: "Postdoc Research, Explained",
  description:
    "My UC Davis postdoc in plain language: when grapevine red blotch virus builds up in a vine, what heat does to it, and what it changes inside the vine.",
  alternates: { canonical: "https://www.prempsingh.com/research/postdoc" },
};

const postdocFig = figIn("postdoc");

const postdocChapters: Chapter[] = [
  {
    id: "titer",
    question: "Does the virus build up as the grapes ripen?",
    plain:
      "Grapevine red blotch virus spoils ripening and wine quality, but nobody knew whether the amount of virus in a vine changes through the season. I counted it at four ripening stages, in vines infected for different numbers of years.",
    blocks: [
      { tag: "Built", text: "A TaqMan digital PCR assay that counts copies of the virus genome in leaf petioles." },
      {
        tag: "Tested",
        text: "Infected Merlot vines in a Central Coast vineyard, sampled before véraison, at véraison, after véraison and at harvest: 128 samples in 2021 and 144 in 2022.",
      },
      {
        tag: "Found",
        text: "In 2021 the virus load climbed through the season: lowest before véraison, highest at harvest (p < 0.05), whatever year the vine was first infected.",
      },
    ],
    figures: [
      postdocFig("study-design", 1800, 1734, "Study design: infected vine groups, four ripening stages, two seasons, digital PCR", "Figure 1, Archives of Virology 2026 (author's file)", "Vines first infected in different years were sampled at four ripening stages over two seasons, and the virus was counted by digital PCR."),
      postdocFig("titer-trends", 1800, 1423, "Virus load rising from pre-véraison to harvest in each infection group, 2021", "Figure 4, Archives of Virology 2026 (author's file)", "Each panel is one group of vines in 2021. In every group, virus load climbs from pre-véraison to harvest."),
    ],
    methods: ["Digital PCR", "TaqMan assay", "QuantStudio 3D", "ANOVA", "Field sampling"],
    papers: [{ label: "Archives of Virology 2026", href: "https://doi.org/10.1007/s00705-026-06634-0" }],
  },
  {
    id: "heat",
    question: "Why did the pattern vanish the next year?",
    plain:
      "In 2022 the same vineyard showed no clear rise in virus load. The biggest difference between the two seasons was the weather.",
    blocks: [
      { tag: "Built", text: "Daily maximum temperatures and hours above 35°C for both seasons, lined up against each sampling date." },
      {
        tag: "Found",
        text: "2022 had repeated heat spikes above 30°C through the sampling window, and virus load no longer differed between ripening stages.",
      },
      {
        tag: "Limits",
        text: "Heat may switch on the vine's RNA-silencing defence and hold the virus down; that idea comes from earlier studies. This work shows the timing fits but did not test the mechanism. One vineyard, one variety, two seasons.",
      },
    ],
    figures: [
      postdocFig("temperature", 1694, 1800, "Daily maximum temperature and hours above 35°C with sampling days marked, 2021 and 2022", "Figure 5, Archives of Virology 2026 (author's file)", "Bars are daily highs, the line counts hours above 35°C, and arrows mark sampling days. Compare the heat around them in 2021 (top) and 2022 (bottom)."),
      postdocFig("titer-by-stage", 1595, 1800, "Virus load by ripening stage and infection group, 2021 compared with 2022", "Figure 2, Archives of Virology 2026 (author's file)", "In 2021 (top) virus load rises towards harvest. In 2022 (bottom) that pattern is gone."),
    ],
    methods: ["Weather data", "Digital PCR", "Two-season comparison"],
    papers: [{ label: "Archives of Virology 2026", href: "https://doi.org/10.1007/s00705-026-06634-0" }],
  },
  {
    id: "omics",
    question: "What does the virus change inside the vine, and why is heat worse?",
    plain:
      "The larger project follows the same vines from virus load to gene activity, berry chemistry and the wine. This part is still being written up.",
    blocks: [
      {
        tag: "Built",
        text: "An automated Snakemake pipeline for 327 RNA-seq samples across two seasons and four ripening stages, plus berry chemistry by SPME-GC-MS and UHPLC-QTOF-MS.",
      },
      {
        tag: "Found",
        text: "Infected vines lost about 4 points of sugar in a cool season and 10 in a hot one, so heat makes the damage about 2.6 times worse. The virus does not set off the vine's immune response; it stops the vine's normal response to heat stress.",
      },
      {
        tag: "Tested",
        text: "A causal mediation model asks how much of the heat effect runs through the virus. For one stress gene, MBF1c, the estimate is 61.8%, with 39 genes as significant go-betweens.",
      },
      {
        tag: "Limits",
        text: "The manuscripts are in preparation, so none of this is peer reviewed yet. The drawing below stands in for the figures until the papers are out.",
      },
    ],
    figures: [],
    diagram: <MediationSketch />,
    methods: ["RNA-seq", "Snakemake", "DESeq2", "SPME-GC-MS", "UHPLC-QTOF-MS", "Causal mediation"],
    papers: [
      { label: "Analysis code on GitHub", href: "https://github.com/prem-p-singh/GRBV-Transcriptomics-Analysis" },
      { label: "The mediation method, explained", href: "/methods/causal-mediation" },
    ],
  },
];

const postdocPapers = publications
  .filter((p) => p.type === "journal" && p.year >= 2025 && !PHD_DATA_PAPERS.has(paperLink(p) ?? ""))
  .sort((a, b) => b.year - a.year);

const postdoc: Part = {
    id: "postdoc",
    kicker: "Postdoc · UC Davis · 2023 to 2026",
    title: "What a virus does to a grapevine, and why heat makes it worse",
    lead: (
      <>
        Grapevine red blotch virus has spread through California vineyards. Infected vines ripen unevenly and make
        poorer wine, and there is no cure once a vine is infected. My postdoc followed infected Merlot vines through
        the season to see when the virus builds up, what the weather does to it, and what it changes inside the vine.
      </>
    ),
    stats: [
      { value: "272", label: "leaf samples counted by digital PCR" },
      { value: "4", label: "ripening stages, two seasons" },
      { value: "327", label: "RNA-seq samples" },
      { value: "2.6×", label: "more sugar lost in a hot season" },
    ],
    chapters: postdocChapters,
    photo: {
      src: "/images/photos/ripe-zinfandel-grapes-in-dry-creek-valley-8958-1920.jpg",
      alt: "Ripe grapes hanging under red autumn vine leaves",
      position: "object-cover object-[50%_60%]",
    },
  };

export default function PostdocResearchPage() {
  return (
    <div className="min-h-screen pt-16">
      <PartHeader
        part={postdoc}
        after={
          <p className="mt-6 text-sm text-muted-foreground">
            Then <a href="#postdoc-papers" className="text-foreground underline">the {postdocPapers.length} papers from the postdoc years</a>.
          </p>
        }
      />
      <ChapterRail items={postdoc.chapters.map((c) => ({ id: c.id, label: c.question }))} />
      {postdoc.chapters.map((c, i) => (
        <ChapterSection key={c.id} chapter={c} index={i} />
      ))}

      <section id="postdoc-papers" aria-labelledby="postdoc-papers-title" className="guided-scroll-section">
        <div className="shell py-[var(--section-gap-s)]">
          <div className="room-title">
            <h2 id="postdoc-papers-title">Papers from the postdoc years</h2>
            <p>
              The virus paper above, a review in preparation, and side work: two Plant Physiology commentaries on
              Brassica disease and a review of CRISPR in microbes.
            </p>
          </div>
          <PaperRows items={postdocPapers} />
        </div>
      </section>
    </div>
  );
}
