import { featuredSoftware as featured, software } from "@/profile/software";

export default function SoftwareShowcase() {
  return (
    <div>
      {/* Machined Hardware Readout Frame */}
      <article
        className="mx-auto max-w-[1000px] border border-[var(--color-rule-strong)] bg-paper-3"
        aria-labelledby="featured-software-title"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3 font-mono text-[12px] text-muted sm:px-5">
          <span>
            RNASEQ-PIPELINE · RELEASE {featured.version.toUpperCase()} · {featured.released.toUpperCase()}
          </span>
          <span className="font-semibold text-accent">
            41 CHECKS PASSED · LINUX / SLURM
          </span>
        </div>

        <div className="bg-black p-2.5">
          <video
            className="aspect-video w-full object-cover"
            src={featured.video.src}
            poster={featured.video.poster}
            aria-label={featured.video.label}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
          />
        </div>

        <div className="grid border-t border-rule sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-center">
          <div className="border-b border-rule px-5 py-5 sm:border-r lg:border-b-0">
            <div className="font-mono text-2xl font-extrabold leading-none text-ink">
              {featured.stats[0].value}
            </div>
            <div className="mt-1.5 text-[13px] text-ink-2">
              {featured.stats[0].label}
            </div>
          </div>
          <div className="border-b border-rule px-5 py-5 lg:border-b-0 lg:border-r">
            <div className="font-mono text-2xl font-extrabold leading-none text-ink">
              {featured.stats[1].value}
            </div>
            <div className="mt-1.5 text-[13px] text-ink-2">
              {featured.stats[1].label}
            </div>
          </div>
          <div className="border-b border-rule px-5 py-5 sm:border-b-0 sm:border-r">
            <div className="font-mono text-2xl font-extrabold leading-none text-ink">
              3 Backends
            </div>
            <div className="mt-1.5 text-[13px] text-ink-2">
              limma-voom, edgeR, DESeq2
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 px-5 py-5">
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-sm"
            >
              <span>GitHub</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={featured.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-frame btn-sm"
            >
              Release Notes
            </a>
          </div>
        </div>
      </article>

      {/* Hairline-Divided 3-Column Repository Matrix */}
      <div className="mt-7 grid border border-rule bg-paper-2 md:grid-cols-3">
        {software.map((repo, index) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex flex-col gap-2.5 border-b border-rule p-6 no-underline transition-colors hover:bg-[#191d24] md:border-b-0 ${
              index < software.length - 1 ? "md:border-r" : ""
            } last:border-b-0`}
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.04em] text-accent">
              {repo.language}
              {repo.status ? ` · ${repo.status}` : ""}
            </span>
            <h3 className="text-lg font-bold tracking-[-0.015em] text-ink">
              {repo.name}
            </h3>
            <p className="text-[14.5px] leading-relaxed text-ink-2">
              {repo.summary}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
