import Link from "next/link";
import Image from "next/image";
import { personal } from "@/profile/personal";
import { publications, bookChapters } from "@/profile/publications";
import { getAllPosts } from "@/lib/mdx";
import { getAllMethodPosts } from "@/lib/methods";
import { getAllDataPosts } from "@/lib/data";
import { formatContentDate } from "@/lib/date";
import HeroClient from "@/components/HeroClient";
import SoftwareShowcase from "@/components/SoftwareShowcase";
import ResearchPathway from "@/components/ResearchPathway";
import HomeResearchPrograms from "@/components/HomeResearchPrograms";
import ResearchSnapshot from "@/components/ResearchSnapshot";
import HomeEvidenceLabs from "@/components/HomeEvidenceLabs";
import WorkExperience from "@/components/WorkExperience";
import PublicationsList from "@/components/PublicationsList";
import NewsletterSignup from "@/components/NewsletterSignup";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function Home() {
  const allPosts = getAllPosts();
  const methodPosts = getAllMethodPosts();
  const dataPosts = getAllDataPosts();
  const picturedPosts = allPosts.filter((post) => post.visualSummary || post.image);
  const latestPosts = (picturedPosts.length >= 5 ? picturedPosts : allPosts).slice(0, 5);
  const [leadPost, ...restPosts] = latestPosts;

  return (
    <>
      {/* 1. Opening Hero + 2. Executive Studio Dossier */}
      <HeroClient />

      {/* 3. Open-Source Software Instrument Stage */}
      <section
        id="software"
        className="band band-void"
        aria-labelledby="software-title"
      >
        <div className="shell">
          <div className="section-bar">
            <div>
              <h2 id="software-title" className="section-heading">
                Your study design. Your reads. A traceable analysis.
              </h2>
              <p className="section-sub">
                RNASeq pipeline turns raw reads into quality reports, gene counts, and differential expression across bulk, small RNA, QuantSeq 3′ end-tag, and dual host-pathogen libraries.
              </p>
            </div>
            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-frame btn-sm"
            >
              All GitHub Repos ↗
            </a>
          </div>
          <SoftwareShowcase />
        </div>
      </section>

      {/* 4. Full-Bleed Architectural Pipeline Plate */}
      <ResearchPathway />

      {/* 5. Deep Research Programs (UC Davis Postdoc & BHU Doctorate) */}
      <HomeResearchPrograms />

      {/* 6. Eight Technical Domains / 96 Verified Methods */}
      <ResearchSnapshot />

      {/* 7. Methods That Travel & Open Data, Decoded */}
      <HomeEvidenceLabs methods={methodPosts} dataStories={dataPosts} />

      {/* 8. Work Experience Ledger */}
      <WorkExperience />

      {/* 9. Automated Research Journal Broadsheet Spread */}
      {leadPost && (
        <section
          id="blog"
          className="band band-void"
          aria-labelledby="blog-title"
        >
          <div className="shell">
            <div className="section-bar">
              <div>
                <h2 id="blog-title" className="section-heading">
                  Field notes on plants, pathogens, and data.
                </h2>
                <p className="section-sub">
                  {allPosts.length} published MDX research notes from the review-first pipeline, pairing automated literature scanning and DOI validation with manual scientific review.
                </p>
              </div>
              <Link href="/blog" className="btn-frame btn-sm">
                Open Research Notebook →
              </Link>
            </div>

            <Link
              href={`/blog/${leadPost.slug}`}
              className="group mb-6 grid border border-[var(--color-rule-strong)] bg-paper-3 no-underline transition-colors hover:border-accent lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
            >
              <div className="relative min-h-[320px] overflow-hidden border-b border-rule bg-paper lg:border-b-0 lg:border-r">
                {(leadPost.visualSummary || leadPost.image) && (
                  <Image
                    src={(leadPost.visualSummary || leadPost.image)!}
                    alt={leadPost.imageAlt || leadPost.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center gap-3 p-6 sm:p-9">
                <span className="font-mono text-[12px] tracking-[0.08em] text-accent">
                  LATEST NOTE · {formatContentDate(leadPost.date, { year: "numeric", month: "short", day: "numeric" })} · {leadPost.readingTime}
                </span>
                <h3 className="text-[clamp(1.45rem,2.3vw,2rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
                  {leadPost.title}
                </h3>
                {leadPost.description && (
                  <p className="text-[15px] leading-relaxed text-ink-2">
                    {leadPost.description}
                  </p>
                )}
                <span className="mt-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.06em] text-ink group-hover:text-accent">
                  Read Field Note →
                </span>
              </div>
            </Link>

            {restPosts.length > 0 && (
              <div className="grid border-l border-t border-rule md:grid-cols-2">
                {restPosts.map((post) => {
                  const thumb = post.visualSummary || post.image;
                  return (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group grid items-center gap-4 border-b border-r border-rule bg-paper p-4 no-underline transition-colors hover:bg-paper-3 sm:grid-cols-[156px_minmax(0,1fr)]"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden border border-[var(--rule-subtle)] bg-paper-3">
                        {thumb && (
                          <Image
                            src={thumb}
                            alt={post.imageAlt || post.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 180px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div>
                        <div className="font-mono text-[11.5px] text-muted tabular-nums">
                          {formatContentDate(post.date, { year: "numeric", month: "short", day: "numeric" })} · {post.readingTime}
                        </div>
                        <h3 className="mt-1.5 text-[16px] font-bold leading-snug text-ink group-hover:text-accent">
                          {post.title}
                        </h3>
                        {post.description && (
                          <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-ink-2">
                            {post.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 10. Peer-Reviewed Publication Archive */}
      <section
        id="research"
        className="band band-surface"
        aria-labelledby="research-title"
      >
        <div className="shell">
          <div className="section-bar">
            <div>
              <h2 id="research-title" className="section-heading">
                Evidence that has passed peer review.
              </h2>
              <p className="section-sub">
                Journal articles and book chapters spanning grapevine virology, diagnostics, multi-omics, nano-formulation, and food safety.
              </p>
            </div>
          </div>
          <PublicationsList publications={[...publications, ...bookChapters]} />
        </div>
      </section>

      {/* 11. Twilight Vineyard Closing Horizon */}
      <section
        id="contact"
        className="guided-scroll-section relative overflow-hidden border-t border-[var(--color-rule-strong)] py-[clamp(92px,10vw,144px)]"
        aria-labelledby="contact-title"
      >
        <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
          <Image
            src="/images/photos/vineyard-in-cabrerolles-1920.jpg"
            alt="Autumn vines in yellow rows with a single cypress beyond"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover object-[50%_60%] brightness-[0.42] contrast-[1.08] saturate-[0.8]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #0a0b0d 0%, rgba(10,11,13,0.45) 45%, #0a0b0d 100%)",
            }}
          />
        </div>

        <div className="shell relative z-[2]">
          <div className="max-w-[820px]">
            <h2 id="contact-title" className="section-heading max-w-[17ch]">
              Better crop decisions, built on stronger biological data.
            </h2>
            <p className="section-sub">{personal.openTo}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href={`mailto:${personal.email}`} className="btn-primary">
                <span>{personal.email}</span>
                <span aria-hidden="true">→</span>
              </a>
              <CopyEmailButton email={personal.email} />
              <Link href="/cv" className="btn-frame">
                Download CV [PDF]
              </Link>
            </div>

            <NewsletterSignup />
          </div>
        </div>
      </section>
    </>
  );
}
