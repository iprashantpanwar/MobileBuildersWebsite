import type { CSSProperties } from "react";
import type { AwardResults, AwardWinner } from "../../data/awards";
import { linkProps } from "../../lib/links";
import { Arrow } from "../ui/Arrow";
import styles from "./AwardWinners.module.css";

const src = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/** Confetti: where each piece lands (% across, steps down), its colour, turn and shape. Clear of the text; below desktop only the top row shows. */
const CONFETTI: [x: number, y: number, color: string, turn: number, round?: boolean][] = [
  [3, 6, "#c7f36b", 24], [9, 15, "#d9d6ff", -38], [16, 5, "#f8c6ad", 62], [22, 7, "#7fd8b5", 0, true],
  [31, 4, "#c7f36b", -20], [68, 5, "#d9d6ff", 40], [76, 7, "#c7f36b", 0, true], [82, 4, "#f8c6ad", -52],
  [88, 14, "#7fd8b5", 30], [95, 7, "#c7f36b", -14], [5, 25, "#f8c6ad", 0, true], [13, 23, "#7fd8b5", 70],
  [91, 24, "#d9d6ff", 0, true], [97, 20, "#f8c6ad", 48], [17, 19, "#d9d6ff", 12], [83, 19, "#c7f36b", 66],
];

/** The winners of an award: a celebration panel with one equal card each. */
export function AwardWinners({ results }: { results: AwardResults }) {
  const titleId = `${results.id}-title`;
  return (
    <section id="winners" className={styles.panel} aria-labelledby={titleId}>
      <div className={styles.rays} aria-hidden="true" />
      <div className={styles.confetti} aria-hidden="true" data-reveal>
        {CONFETTI.map(([x, y, color, turn, round], i) => (
          <span
            key={i}
            className={[round && styles.dot, y > 7 && styles.low].filter(Boolean).join(" ") || undefined}
            style={
              {
                left: `${x}%`,
                "--y": y,
                background: color,
                "--turn": `${turn}deg`,
                "--from-x": `${(50 - x) * 6}px`,
                "--delay": `${i * 25}ms`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <header className={styles.header} data-reveal>
        <p className={`mono ${styles.kicker}`}>{results.title}</p>
        <h3 id={titleId} className={styles.title}>
          Meet the <span>winners.</span>
        </h3>
        <p className={styles.summary}>{results.summary}</p>
      </header>

      <ol role="list" className={styles.grid}>
        {results.winners.map((w, i) => (
          <li key={w.category} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}>
            <WinnerCard winner={w} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function WinnerCard({ winner: w }: { winner: AwardWinner }) {
  return (
    <article className={`${styles.card} ${styles[w.tone]}`}>
      <div className={styles.medal}>
        <Laurel />
        <img
          src={src(w.photo)}
          alt={`Portrait of ${w.name}`}
          width={424}
          height={424}
          loading="lazy"
          decoding="async"
          className={styles.photo}
        />
        <img src={src(w.emblem)} alt="" width={180} height={180} loading="lazy" className={styles.emblem} />
        <span className={styles.ribbon}>Winner</span>
      </div>
      <div className={styles.body}>
        <p className={`mono ${styles.category}`}>{w.category}</p>
        <h4 className={styles.name}>{w.name}</h4>
        <p className={styles.role}>{w.role}</p>
      </div>
      {w.linkedin && (
        <a {...linkProps(w.linkedin)} className={styles.link}>
          LinkedIn <Arrow direction="up-right" className={styles.arrow} />
          <span className="visually-hidden"> profile of {w.name} (opens in a new tab)</span>
        </a>
      )}
    </article>
  );
}

/** Two laurel branches around the photo, as on the announcement posts. */
function Laurel() {
  const leaves = Array.from({ length: 9 }, (_, i) => 28 + i * 15);
  const branch = leaves.map((deg) => (
    <g key={deg} transform={`rotate(${deg} 100 100) translate(100 11)`}>
      <path d="M0 0C-3 -7 -1 -13 6 -16C9 -9 7 -3 0 0Z" transform="rotate(38)" />
      <path d="M0 0C-3 -7 -1 -13 6 -16C9 -9 7 -3 0 0Z" transform="rotate(112)" />
    </g>
  ));
  return (
    <svg viewBox="0 0 200 200" className={styles.laurel} aria-hidden="true">
      <g>{branch}</g>
      <g transform="translate(200 0) scale(-1 1)">{branch}</g>
      <path d="M142 21A89 89 0 0 1 142 179M58 21A89 89 0 0 0 58 179" className={styles.stem} />
    </svg>
  );
}
