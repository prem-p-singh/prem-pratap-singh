import Image from "next/image";
import { ExternalLink } from "lucide-react";

interface VisualSummaryProps {
  src: string;
  alt: string;
  label?: string;
  credit?: { author: string; license: string; url: string };
}

export default function VisualSummary({
  src,
  alt,
  label = "Visual summary",
  credit,
}: VisualSummaryProps) {
  return (
    <figure className="paper-panel not-prose mt-5">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the ${label.toLowerCase()} at full size`}
        className="block bg-card"
      >
        <Image
          src={src}
          alt={alt}
          width={1672}
          height={941}
          sizes="(min-width: 1280px) 1152px, 100vw"
          className="h-auto w-full"
        />
      </a>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border px-4 py-3 text-sm text-muted-foreground sm:px-5">
        {credit ? (
          <span className="min-w-0">
            Photo:{" "}
            <a href={credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {credit.author}
            </a>{" "}
            ({credit.license}, Wikimedia Commons)
          </span>
        ) : (
          <span>{label}</span>
        )}
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-medium text-foreground no-underline hover:text-accent hover:underline"
        >
          Open full size <ExternalLink className="size-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}
