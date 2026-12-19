"use client";

import { type CSSProperties, useState, useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";
import styles from "./Snowfall.module.css";

// December 1 to January 1 on the visitor's own clock, every year.
const isSnowSeason = () => {
  const now = new Date();
  return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() === 1);
};
const noUpdates = () => () => {};

// Fixed, evenly scattered values, so the snow never clumps. Every fifth flake is a drawn crystal.
const flakes = Array.from({ length: 36 }, (_, i) => {
  const crystal = i % 5 === 0;
  const fall = 14 + ((i * 7) % 12);
  return {
    crystal,
    style: {
      "--x": `${(i * 61.8) % 100}%`,
      "--size": `${crystal ? 14 + (i % 3) * 4 : 3 + (i % 4)}px`,
      "--opacity": crystal ? 0.55 : 0.45 + (i % 3) * 0.15,
      "--fall": `${fall}s`,
      "--delay": `${-((i * 0.37) % 1) * fall}s`,
      "--drift": `${((i % 5) - 2) * 18}px`,
    } as CSSProperties,
  };
});

export default function Snowfall() {
  const inSeason = useSyncExternalStore(noUpdates, isSnowSeason, () => false);
  const [stopped, setStopped] = useState(false);

  if (!inSeason || stopped) return null;

  return (
    <>
      <div className={styles.sky} aria-hidden="true">
        <span className={styles.frostLeft} />
        <span className={styles.frostRight} />
        {flakes.map(({ crystal, style }, i) =>
          crystal ? (
            <Snowflake key={i} className={styles.flake} style={style} strokeWidth={1.5} />
          ) : (
            <span key={i} className={`${styles.flake} ${styles.dot}`} style={style} />
          )
        )}
      </div>
      <button
        type="button"
        onClick={() => setStopped(true)}
        className={`${styles.stop} min-h-11 rounded-full border border-rule bg-paper px-4 text-sm text-ink hover:bg-paper-3`}
      >
        Turn off winter look
      </button>
    </>
  );
}
