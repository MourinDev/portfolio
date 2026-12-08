// Grade decorativa no estilo da de commits do GitHub (a mesma do banner do LinkedIn).
// Os níveis são gerados com semente fixa, então a grade é igual em todo build.

const SHADES = ["bg-surface", "bg-[#0e4429]", "bg-[#006d32]", "bg-[#26a641]", "bg-[#39d353]"];

function levels(cols: number, rows: number, seed: number) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const out: { level: number; opacity: number }[] = [];
  for (let c = 0; c < cols; c++) {
    const fade = 1 - c / cols;
    for (let r = 0; r < rows; r++) {
      const v = rnd() * (0.55 + fade);
      const level = v < 0.45 ? 0 : v < 0.7 ? 1 : v < 0.9 ? 2 : v < 1.1 ? 3 : 4;
      out.push({ level, opacity: 0.35 + 0.65 * fade });
    }
  }
  return out;
}

export function CommitGrid({ cols = 15, seed = 7, className = "" }: { cols?: number; seed?: number; className?: string }) {
  const cells = levels(cols, 7, seed);
  return (
    <div
      aria-hidden="true"
      className={`grid grid-flow-col grid-rows-7 gap-1.5 ${className}`}
      style={{ gridAutoColumns: "1.1rem" }}
    >
      {cells.map((cell, i) => (
        <span
          key={i}
          className={`block size-[1.1rem] rounded-[4px] ${SHADES[cell.level]}`}
          style={{ opacity: cell.opacity }}
        />
      ))}
    </div>
  );
}
