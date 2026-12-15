/**
 * The two routes the mediation model separates, drawn by hand. It is a schematic,
 * labelled as one, and carries only numbers already public on the methods page.
 */
export default function MediationSketch() {
  const box = { rx: 0, fill: "var(--color-paper-3)", stroke: "var(--color-rule)", strokeWidth: 1.5 };
  const text = { fill: "var(--color-ink)", fontFamily: "var(--font-display)", fontSize: 26 };
  const note = { fill: "var(--color-ink-2)", fontFamily: "var(--font-body)", fontSize: 17 };

  return (
    <figure>
      <div className="photo-frame bg-[var(--color-paper-2)] p-4 sm:p-8">
        <svg viewBox="0 0 960 360" role="img" aria-labelledby="mediation-sketch-title" className="h-auto w-full">
          <title id="mediation-sketch-title">
            Schematic: heat affects the vine&apos;s heat-stress genes directly, and also through the virus. For the gene
            MBF1c, 61.8% of the effect runs through the virus.
          </title>
          <defs>
            <marker id="ms-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" fill="var(--color-ink-2)" />
            </marker>
            <marker id="ms-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" fill="var(--color-accent)" />
            </marker>
          </defs>

          <text x="24" y="34" {...note} fontSize={15} letterSpacing="2">
            SCHEMATIC, NOT DATA
          </text>

          {/* Nodes */}
          <rect x="24" y="150" width="190" height="84" {...box} />
          <text x="119" y="200" textAnchor="middle" {...text}>Heat</text>

          <rect x="385" y="60" width="190" height="84" {...box} />
          <text x="480" y="110" textAnchor="middle" {...text}>Virus load</text>

          <rect x="716" y="150" width="220" height="84" {...box} />
          <text x="826" y="186" textAnchor="middle" {...text}>Vine&apos;s heat</text>
          <text x="826" y="216" textAnchor="middle" {...text}>response</text>

          {/* Route through the virus, in the accent */}
          <path d="M214 172 L383 112" stroke="var(--color-accent)" strokeWidth="3" fill="none" markerEnd="url(#ms-arrow-accent)" />
          <path d="M575 112 L714 172" stroke="var(--color-accent)" strokeWidth="3" fill="none" markerEnd="url(#ms-arrow-accent)" />
          <text x="480" y="36" textAnchor="middle" {...note} fill="var(--color-accent)">
            Through the virus: 61.8% for the stress gene MBF1c
          </text>

          {/* Direct route */}
          <path d="M214 212 C 420 320, 540 320, 714 212" stroke="var(--color-ink-2)" strokeWidth="2" strokeDasharray="7 6" fill="none" markerEnd="url(#ms-arrow)" />
          <text x="480" y="312" textAnchor="middle" {...note}>
            Direct: heat acting on the vine without the virus
          </text>
        </svg>
      </div>
      <figcaption className="mt-3">
        <span className="block max-w-[70ch] text-base leading-relaxed text-foreground">
          Heat can change the vine&apos;s stress genes directly, or by changing how much virus there is. The model splits
          the two. 39 genes came out as significant go-betweens.
        </span>
        <span className="mt-1 block text-sm text-muted">Drawn for this page; the numbers come from the mediation analysis.</span>
      </figcaption>
    </figure>
  );
}
