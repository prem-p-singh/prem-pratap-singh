import Link from "next/link";
import type { MentorLink } from "@/components/Timeline";
import { workExperience } from "@/profile/experience";

const roleDetails: Record<
  string,
  { summary: string; evidence: string[]; label: string }
> = {
  "Research Fellow": {
    summary:
      "AI-assisted discovery in the biology domain, connecting domain science with computational evaluation and workflows.",
    evidence: ["AI for science", "Biological reasoning"],
    label: "Fellowship",
  },
  "Postdoctoral Scholar": {
    summary:
      "Led the field, laboratory, and computational work on California field crop diseases, including Grapevine Red Blotch Virus, from vineyard sampling and digital PCR through RNA sequencing and biological interpretation.",
    evidence: ["300+ crop samples", "1.3B+ sequencing reads", "Reusable Snakemake pipelines"],
    label: "Field + Data",
  },
  "MOVE Fellow, AI Trainer (part-time)": {
    summary:
      "Evaluate scientific reasoning in biology for frontier AI systems and document the failure patterns that matter to accuracy and trust.",
    evidence: ["Biology-domain evaluation", "Reference answers", "Failure analysis"],
    label: "Scientific AI",
  },
  "Ph.D. Research Scholar": {
    summary:
      "Developed plant-based treatments for food-borne molds by combining formulation chemistry, wet-lab assays, transcriptomics, and computational modeling.",
    evidence: ["85% less mold growth", "Aflatoxin eliminated", "6 first-author papers"],
    label: "Mechanism",
  },
};

function groupMentors(mentors: string | MentorLink[] | undefined) {
  if (!mentors || typeof mentors === "string") return { current: [], former: [] };
  const withAffiliation = (mentor: MentorLink) => ({
    ...mentor,
    affiliation: (mentor.note ?? "")
      .split(",")
      .map((part) => part.trim())
      .filter((part) => part && !/^(current|former|deceased)/i.test(part))
      .join(", "),
  });
  return {
    current: mentors.filter((m) => !/former/i.test(m.note ?? "")).map(withAffiliation),
    former: mentors.filter((m) => /former/i.test(m.note ?? "")).map(withAffiliation),
  };
}

export default function WorkExperience() {
  return (
    <section
      id="experience"
      className="band band-surface"
      aria-labelledby="work-experience-title"
    >
      <div className="shell">
        <div className="section-bar">
          <div>
            <h2 id="work-experience-title" className="section-heading">
              Where I have done the work.
            </h2>
            <p className="section-sub">
              Roles spanning crop pathology, molecular diagnostics, data science, and scientific AI evaluation.
            </p>
          </div>
          <Link href="/cv" className="btn-frame btn-sm">
            Full CV [PDF]
          </Link>
        </div>

        <ul className="border-t border-[var(--color-rule-strong)]">
          {workExperience.map((role) => {
            const detail = roleDetails[role.title];
            if (!detail) return null;
            const mentors = groupMentors(role.mentor);
            const allMentors = [...mentors.current, ...mentors.former];

            return (
              <li
                key={role.title}
                className="grid gap-x-8 gap-y-6 border-b border-rule py-9 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <div className="font-mono text-sm font-semibold text-accent tabular-nums">
                    {role.startDate} to {role.endDate}
                  </div>
                  {role.location && (
                    <div className="mt-1 text-sm text-muted">{role.location}</div>
                  )}
                  <span className="mt-3 inline-block border border-rule px-2.5 py-1 font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-2">
                    {detail.label}
                  </span>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-base font-medium text-ink-2">
                    {role.organization}
                  </p>
                  <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-ink-2">
                    {detail.summary}
                  </p>
                  {allMentors.length > 0 && (
                    <p className="mt-4 text-xs text-muted">
                      <span className="font-mono uppercase tracking-[0.06em]">Mentors: </span>
                      {allMentors.map((m, idx) => (
                        <span key={m.name}>
                          {idx > 0 ? " · " : ""}
                          {m.url ? (
                            <a
                              href={m.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-ink-2 underline-offset-4 hover:text-accent hover:underline"
                            >
                              {m.name}
                            </a>
                          ) : (
                            <span className="text-ink-2">{m.name}</span>
                          )}
                        </span>
                      ))}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-4">
                  <ul
                    className="border-t border-rule"
                    aria-label={`${role.title} highlights`}
                  >
                    {detail.evidence.map((item) => (
                      <li
                        key={item}
                        className="border-b border-rule py-2.5 font-mono text-[13.5px] text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
