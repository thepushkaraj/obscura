import { Reveal } from "../Reveal";

/**
 * Problem — agitate the real pain, precisely. Most "encrypted" note apps still
 * hold keys server-side, so a breach, a subpoena, or a rogue admin yields
 * plaintext. Obscura never holds the key. Show the threat model, not adjectives.
 */
const ROWS: { capability: string; others: boolean; obscura: boolean }[] = [
  { capability: "Notes encrypted in transit (TLS)", others: true, obscura: true },
  { capability: "Notes encrypted at rest on the server", others: true, obscura: true },
  {
    capability: "Server never holds the decryption key",
    others: false,
    obscura: true,
  },
  {
    capability: "Stays secret if the full database leaks",
    others: false,
    obscura: true,
  },
  {
    capability: "Stays secret under a subpoena or admin access",
    others: false,
    obscura: true,
  },
  { capability: "You can read the code that does all this", others: false, obscura: true },
];

export function Problem() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-codex-gold">
              The threat model
            </p>
            <h2 className="font-heading text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-codex-text md:text-[2.6rem]">
              &ldquo;End-to-end encrypted&rdquo; means very little{" "}
              <span className="italic text-codex-gold">
                if the server holds your keys.
              </span>
            </h2>
            <p className="max-w-[40rem] font-sans text-[15px] leading-[1.7] text-codex-muted">
              Most note apps encrypt in transit and at rest, then keep a
              key on the server to power search, sync, or recovery. That means a
              breach, a subpoena, or an insider can turn your notes into
              plaintext. Obscura is built so the key is never on the server at
              all.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 overflow-hidden rounded-lg border border-stone-200 bg-white">
            {/* header */}
            <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-stone-200 bg-stone-50/60 px-5 py-3 sm:px-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-400">
                Capability
              </span>
              <span className="hidden w-28 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-stone-400 sm:block">
                Typical apps
              </span>
              <span className="hidden w-28 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-codex-gold sm:block">
                Obscura
              </span>
            </div>

            {/* rows */}
            <ul>
              {ROWS.map((r) => (
                <li
                  key={r.capability}
                  className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-stone-100 px-5 py-4 last:border-b-0 sm:grid-cols-[1fr_auto_auto] sm:px-7"
                >
                  <span className="font-sans text-[13.5px] leading-snug text-stone-700">
                    {r.capability}
                  </span>

                  {/* typical apps — desktop */}
                  <Mark
                    ok={r.others}
                    className="hidden w-28 justify-center sm:flex"
                  />
                  {/* obscura — desktop */}
                  <Mark
                    ok={r.obscura}
                    accent
                    className="hidden w-28 justify-center sm:flex"
                  />

                  {/* mobile: a compact pill for Obscura only */}
                  <span className="flex items-center gap-1.5 sm:hidden">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                        r.obscura
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-stone-100 text-stone-400"
                      }`}
                    >
                      {r.obscura ? "Obscura" : "Not here"}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-6 max-w-2xl font-sans text-[13px] italic leading-relaxed text-stone-500">
            The difference is structural, not promotional: because your master
            key is derived from your password and never leaves the browser, the
            server physically cannot decrypt your notes.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Mark({
  ok,
  accent,
  className = "",
}: {
  ok: boolean;
  accent?: boolean;
  className?: string;
}) {
  if (ok) {
    return (
      <span className={`items-center gap-1.5 ${className}`}>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className={`h-4 w-4 ${accent ? "text-emerald-600" : "text-stone-400"}`}
          aria-hidden
        >
          <path
            d="M4 10.5l3.5 3.5L16 5.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }
  return (
    <span className={`items-center gap-1.5 text-stone-300 ${className}`}>
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
        <path
          d="M6 6l8 8M14 6l-8 8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
