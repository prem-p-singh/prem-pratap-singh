export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: "journal" | "conference" | "preprint" | "thesis" | "book";
  methods?: string[];
  links?: {
    paper?: string;
    code?: string;
    doi?: string;
    slides?: string;
  };
  abstract?: string;
}

export default function PublicationCard({ publication }: { publication: Publication }) {
  const { title, venue, year, type, methods, links } = publication;
  const href =
    links?.doi && links.doi !== "#"
      ? links.doi
      : links?.paper && links.paper !== "#"
        ? links.paper
        : undefined;

  return (
    <div className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[72px_minmax(0,1fr)_auto]">
      <span className="font-mono text-[14px] font-semibold text-accent tabular-nums">
        {year}
      </span>

      <div>
        <h3 className="font-sans! text-[15.5px] font-semibold leading-snug tracking-normal text-ink">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline hover:text-accent hover:underline"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="mt-1 text-[13.5px] text-muted">
          {venue}
          {methods && methods.length > 0 ? ` · ${methods.slice(0, 3).join(", ")}` : ""}
        </p>
      </div>

      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-self-start whitespace-nowrap border border-[var(--color-rule-strong)] px-3 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-2 no-underline transition-colors hover:border-ink hover:bg-ink hover:text-paper sm:justify-self-end"
        >
          Read ↗
        </a>
      ) : (
        <span className="inline-flex justify-self-start whitespace-nowrap border border-rule px-3 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted sm:justify-self-end">
          {type === "book" ? "Chapter" : "Article"}
        </span>
      )}
    </div>
  );
}
