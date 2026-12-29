"use client";

import { useMemo, useState } from "react";
import PublicationCard, { type Publication } from "@/components/PublicationCard";

const INITIAL_COUNT = 6;

type FilterType = "all" | "journal" | "book";

export default function PublicationsList({ publications }: { publications: Publication[] }) {
  const [showAll, setShowAll] = useState(false);
  const [typeFilter, setTypeFilter] = useState<FilterType>("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [query, setQuery] = useState("");

  const published = useMemo(
    () => publications.filter((p) => p.venue !== "In Preparation"),
    [publications]
  );

  const allMethods = useMemo(() => {
    const methods = new Set<string>();
    published.forEach((p) => p.methods?.forEach((m) => methods.add(m)));
    return Array.from(methods).sort();
  }, [published]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter((p) => {
      if (typeFilter !== "all" && p.type !== typeFilter) return false;
      if (methodFilter !== "all" && !p.methods?.includes(methodFilter)) return false;
      if (q) {
        const hay = `${p.title} ${p.authors.join(" ")} ${p.venue} ${p.year} ${(p.methods ?? []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [methodFilter, published, query, typeFilter]);

  const displayed = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);
  const journalCount = published.filter((p) => p.type === "journal").length;
  const bookCount = published.filter((p) => p.type === "book").length;

  function selectType(type: FilterType) {
    setTypeFilter(type);
    setShowAll(false);
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="arch-tabs w-full sm:w-auto" role="group" aria-label="Filter publications by type">
          {(
            [
              { id: "all", label: `Published (${published.length})` },
              { id: "journal", label: `Articles (${journalCount})` },
              { id: "book", label: `Chapters (${bookCount})` },
            ] as Array<{ id: FilterType; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={typeFilter === tab.id}
              onClick={() => selectType(tab.id)}
              className={`arch-tab flex-1 px-3 sm:flex-initial sm:px-4 ${typeFilter === tab.id ? "active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAll(false);
            }}
            placeholder="Filter by title, journal, or method..."
            aria-label="Filter publications"
            className="paper-control h-[42px] min-w-0 flex-1 px-3.5 text-sm sm:w-64 sm:flex-initial"
          />

          <select
            value={methodFilter}
            aria-label="Filter by method"
            onChange={(e) => {
              setMethodFilter(e.target.value);
              setShowAll(false);
            }}
            className="paper-control h-[42px] w-full px-3 text-sm sm:w-48"
          >
            <option value="all">All methods</option>
            {allMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>
      </div>

      {displayed.length > 0 ? (
        <ul className="border-t border-[var(--color-rule-strong)]">
          {displayed.map((publication, index) => (
            <li
              key={`${publication.title}-${index}`}
              className="border-b border-rule px-2 py-4 transition-colors hover:bg-paper-2"
            >
              <PublicationCard publication={publication} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-t border-rule py-8 text-sm text-muted">
          No publications match these filters.
        </p>
      )}

      {filtered.length > INITIAL_COUNT && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="btn-frame btn-sm"
          >
            {showAll ? `Show top ${INITIAL_COUNT}` : `Show all ${filtered.length} publications`}
          </button>
        </div>
      )}
    </div>
  );
}
