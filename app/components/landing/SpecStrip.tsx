/**
 * SpecStrip — credibility for a crypto product isn't customer logos, it's the
 * actual primitives and constants. One tight, scannable line. No fabricated
 * "trusted by" row.
 */
const SPECS: { label: string; value: string }[] = [
  { label: "Encryption", value: "AES-256-GCM" },
  { label: "Key derivation", value: "PBKDF2 · SHA-256" },
  { label: "Iterations", value: "600,000" },
  { label: "Keys held", value: "Client-side only" },
  { label: "Source", value: "Fully open" },
];

export function SpecStrip() {
  return (
    <section className="border-y border-stone-200/70 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <ul className="flex flex-col divide-y divide-stone-100 py-1 sm:flex-row sm:divide-x sm:divide-y-0">
          {SPECS.map((s) => (
            <li
              key={s.label}
              className="flex flex-1 items-baseline justify-between gap-3 px-1 py-3 sm:flex-col sm:items-start sm:gap-1 sm:px-6 sm:py-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-400">
                {s.label}
              </span>
              <span className="font-heading text-base text-codex-text sm:text-lg">
                {s.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
