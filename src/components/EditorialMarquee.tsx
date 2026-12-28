const ITEMS = [
  "Software a medida",
  "Automatización & IA",
  "Cloud & APIs",
  "Apps móviles & UX/UI",
  "Consultoría tecnológica",
  "Entregas semanales",
] as const;

/**
 * Cinta tipográfica editorial en CSS puro (GPU translateX).
 * Se pausa al pasar el cursor y se desactiva con `prefers-reduced-motion`.
 */
export function EditorialMarquee() {
  const track = (
    <ul className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-on-red-muted">
      {ITEMS.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-8 whitespace-nowrap"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="inline-block h-1 w-1 rounded-full bg-on-red/55"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-label="Especialidades y ritmo de trabajo"
      className="group relative overflow-hidden border-y border-line-red bg-red-deep/40 py-3.5"
    >
      <div className="editorial-marquee-track flex w-max group-hover:[animation-play-state:paused]">
        {track}
        <div aria-hidden="true" className="flex shrink-0">
          {track}
        </div>
      </div>
    </div>
  );
}
