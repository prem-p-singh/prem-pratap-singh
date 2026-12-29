import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Publication } from "@/components/PublicationCard";

// takeaway is what a general reader should see in the figure; label is where it comes from.
export type Figure = { src: string; width: number; height: number; alt: string; label: string; takeaway?: string };
export type Block = { tag: "Built" | "Tested" | "Found" | "Limits"; text: string };
export type Chapter = {
  id: string;
  question: string;
  plain: string;
  blocks: Block[];
  figures: Figure[];
  /** A drawn stand-in where the paper's figures are not public yet. */
  diagram?: ReactNode;
  methods: string[];
  papers: { label: string; href: string }[];
};

export const figIn =
  (dir: string) =>
  (name: string, width: number, height: number, alt: string, label: string, takeaway?: string): Figure => ({
    src: `/research/${dir}/${name}.png`,
    width,
    height,
    alt,
    label,
    takeaway,
  });

// PhD years run 2017 to 2023; papers written from PhD data kept appearing until 2026.
export const PHD_DATA_PAPERS = new Set(["https://doi.org/10.1016/j.ijfoodmicro.2026.111632"]);
export const paperLink = (p: Publication) => p.links?.doi ?? p.links?.paper;

// .figure in site.css sets the ink colour unlayered, so a Tailwind colour class loses to it.
export const accent = { color: "var(--color-accent)" };

export const pad = (n: number) => String(n).padStart(2, "0");

// Only the finding carries the chartreuse; the other notes stay in the ink.
const tagTone: Record<Block["tag"], string> = {
  Built: "text-muted-foreground",
  Tested: "text-muted-foreground",
  Found: "text-accent",
  Limits: "text-muted",
};

const isWide = (f: Figure) => f.width / f.height > 1.6;
// A lone portrait figure cannot pair up, so it takes the full row at a capped width.
const narrowCount = (c: Chapter) => c.figures.filter((f) => !isWide(f)).length;

export function FigureWell({ f, wide }: { f: Figure; wide: boolean }) {
  return (
    <figure className={wide ? "md:col-span-2" : undefined}>
      <a
        href={f.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full-size figure: ${f.alt}`}
        className="block border border-rule bg-paper p-2.5 transition-colors hover:border-accent"
      >
        <div className="bg-[var(--cream-paper)] p-3 sm:p-5">
          <Image
            src={f.src}
            width={f.width}
            height={f.height}
            alt={f.alt}
            sizes={wide ? "(min-width: 1024px) 90vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
            className={`mx-auto h-auto w-full ${wide && !isWide(f) ? "max-w-2xl" : ""}`}
          />
        </div>
      </a>
      <figcaption className="mt-3">
        {f.takeaway && <span className="block max-w-[70ch] text-base leading-relaxed text-foreground">{f.takeaway}</span>}
        <span className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
          <span>{f.label}</span>
          <a href={f.src} target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-[0.06em] text-accent no-underline hover:underline">
            Open full size ↗
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
export type Part = {
  id: string;
  kicker: string;
  title: string;
  lead: ReactNode;
  stats: { value: string; label: string }[];
  chapters: Chapter[];
  photo: { src: string; alt: string; position: string };
};

const researchPages = [
  { id: "phd", href: "/research", label: "PhD", detail: "Plant oils against a toxin-making mould" },
  { id: "postdoc", href: "/research/postdoc", label: "Postdoc", detail: "A grapevine virus and the heat" },
];

/** The two research pages, as a pair of ruled tabs. The current one carries the chartreuse rule. */
export function ResearchSwitch({ current }: { current: string }) {
  return (
    <nav aria-label="Research pages" className="grid grid-cols-2 gap-x-6 border-b border-rule">
      {researchPages.map((p, i) => {
        const active = p.id === current;
        return (
          <Link
            key={p.id}
            href={p.href}
            aria-current={active ? "page" : undefined}
            className={`-mb-px border-b-2 py-3 no-underline transition-colors ${active ? "border-[var(--color-accent)]" : "border-transparent hover:border-rule"}`}
          >
            <span className="flex items-baseline gap-3">
              <span className="figure text-[length:var(--text-xl)]" style={active ? accent : undefined}>{pad(i + 1)}</span>
              <span className={`text-sm font-bold ${active ? "text-foreground" : "text-muted-foreground"}`}>{p.label}</span>
            </span>
            <span className="mt-1 hidden text-sm text-muted sm:block">{p.detail}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function PaperRows({ items }: { items: Publication[] }) {
  return (
    <ol className="index-list mt-6">
      {items.map((p) => {
        const href = paperLink(p);
        const first = p.authors[0] === "P. P. Singh";
        return (
          <li key={p.title} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[5rem_1fr_8rem]">
            <span className="figure text-[length:var(--text-xl)]">{p.year}</span>
            <div>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-base text-foreground no-underline hover:underline">
                  {p.title}
                </a>
              ) : (
                <span className="text-base text-foreground">{p.title}</span>
              )}
              <p className="mt-1 text-sm text-muted-foreground">{p.venue}</p>
            </div>
            <span className="text-sm text-muted sm:text-right" style={first ? accent : undefined}>
              {first ? "First author" : "Co-author"}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function PartHeader({ part, after }: { part: Part; after: ReactNode }) {
  return (
    <header id={part.id} className="shell guided-scroll-section">
      <div className="room-green room-bleed pb-12 pt-8 sm:pt-10">
        <ResearchSwitch current={part.id} />
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden border border-rule bg-paper-2 sm:aspect-[21/9]">
          <Image src={part.photo.src} alt={part.photo.alt} fill priority sizes="100vw" className={part.photo.position} />
        </div>
        <p className="mt-10 text-sm font-medium text-muted lg:mt-14">{part.kicker}</p>
        <h1 className="mt-5 max-w-[20ch] text-foreground">{part.title}</h1>
        <p className="lead mt-6 text-muted-foreground">{part.lead}</p>

        {/* The counts, set like the homepage: figures parted by rules. */}
        <dl className="mt-12 grid border-y border-rule sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-rule">
          {part.stats.map((st, i) => (
            <div key={st.label} className="flex flex-col-reverse justify-end gap-3 border-t border-rule py-6 first:border-t-0 sm:border-t-0 lg:px-6 lg:first:pl-0">
              <dt className="text-sm font-medium leading-snug text-muted">{st.label}</dt>
              <dd className="figure whitespace-nowrap text-[clamp(2.25rem,3.4vw,3.5rem)] font-bold tracking-[-0.03em]" style={i === 0 ? accent : undefined}>{st.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <nav aria-label={`${part.id} chapters`} className="py-[var(--section-gap-s)]">
        <p className="text-sm font-medium text-muted">{part.chapters.length} questions, in order</p>
        <ol className="index-list mt-6">
          {part.chapters.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="card-hover grid grid-cols-[4rem_1fr] items-baseline gap-x-6 py-5 no-underline sm:grid-cols-[6rem_1fr]">
                <span className="figure text-[length:var(--text-2xl)]" style={accent}>{pad(i + 1)}</span>
                <span className="font-display text-[length:var(--text-title)] text-foreground">{c.question}</span>
              </a>
            </li>
          ))}
        </ol>
        {after}
      </nav>
    </header>
  );
}

export function ChapterSection({ chapter, index }: { chapter: Chapter; index: number }) {
  const band = index % 2 === 1 ? "band-cream" : "";
  return (
    <section id={chapter.id} aria-labelledby={`${chapter.id}-title`} className={`guided-scroll-section ${band}`}>
      <div className="shell grid gap-x-8 gap-y-10 py-[var(--section-gap-s)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="figure text-[clamp(3.5rem,7vw,6.5rem)]" style={accent}>{pad(index + 1)}</p>
          <h3 id={`${chapter.id}-title`} className="mt-6 max-w-none text-[length:var(--text-3xl)] leading-tight">
            {chapter.question}
          </h3>
        </div>

        <div className="lg:col-span-7">
          <p className="lead text-foreground">{chapter.plain}</p>
          <dl className="index-list mt-8">
            {chapter.blocks.map((block) => (
              <div key={block.tag} className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[7rem_1fr]">
                <dt className={`text-xs font-bold uppercase tracking-[0.16em] ${tagTone[block.tag]}`}>{block.tag}</dt>
                <dd className="max-w-[62ch] text-base leading-relaxed text-foreground">{block.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        {chapter.diagram && <div className="lg:col-span-12">{chapter.diagram}</div>}

        {chapter.figures.length > 0 && (
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:col-span-12">
            {chapter.figures.map((f) => (
              <FigureWell key={f.src} f={f} wide={isWide(f) || narrowCount(chapter) === 1} />
            ))}
          </div>
        )}

        <div className="grid gap-6 border-t border-rule pt-6 lg:col-span-12 lg:grid-cols-12">
          <ul className="flex flex-wrap items-start gap-2 self-start lg:col-span-7" aria-label="Methods">
            {chapter.methods.map((m) => (
              <li key={m} className="paper-control px-3 py-1 text-sm">
                {m}
              </li>
            ))}
          </ul>
          <ul className="space-y-2 text-sm lg:col-span-5" aria-label="Read more">
            {chapter.papers.map((p) => (
              <li key={p.href + p.label}>
                <a href={p.href} {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-foreground underline">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

