import { Reveal } from "../Reveal";

/**
 * HowItWorks — one connected key-chain pipeline, not three equal cards.
 * Renders as a horizontal flow on desktop, a vertical staircase on mobile.
 * The constants are real (600,000 iterations, AES-256-GCM, 12-byte IV) so a
 * skeptical reader sees the actual process, not adjectives.
 */
const STEPS = [
  {
    n: "01",
    title: "You type a password",
    body: "It never leaves your browser. PBKDF2 derives a key from it using 600,000 iterations of SHA-256.",
    code: "password → PBKDF2 → key",
  },
  {
    n: "02",
    title: "It unlocks your master key",
    body: "Your master key is stored encrypted on the server. The PBKDF2 key decrypts it, in memory, as a non-extractable CryptoKey.",
    code: "wrapped key → decrypt → master key",
  },
  {
    n: "03",
    title: "Each note is encrypted",
    body: "AES-256-GCM with a fresh 12-byte IV per note, run entirely in the browser via the Web Crypto API.",
    code: "note + key + IV → AES-GCM",
  },
  {
    n: "04",
    title: "Only ciphertext syncs",
    body: "The server stores opaque encrypted blobs. Even with full database access, your notes stay unreadable without your password.",
    code: "ciphertext → server → just bytes",
  },
];

export function HowItWorks() {
  return (
    <section className="relative border-y border-stone-200/70 bg-white py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-codex-gold">
              The chain
            </p>
            <h2 className="font-heading text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-codex-text md:text-[2.6rem]">
              From thought to ciphertext,{" "}
              <span className="italic text-codex-gold">four steps.</span>
            </h2>
            <p className="max-w-[40rem] font-sans text-[15px] leading-[1.7] text-codex-muted">
              Your password never leaves your device. Here is the exact path a
              note takes, the same path you can read in the source.
            </p>
          </div>
        </Reveal>

        {/* Desktop: connected horizontal pipeline */}
        <Reveal delay={80}>
          <ol className="mt-14 hidden lg:grid lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li
                key={s.n}
                className="relative border-t-2 border-stone-200 pt-7 pr-6"
              >
                {/* node on the rule */}
                <span
                  className="absolute -top-[7px] left-0 h-3 w-3 rounded-full border-2 border-codex-gold bg-white"
                  aria-hidden
                />
                {/* connector arrow between steps */}
                {i < STEPS.length - 1 && (
                  <span
                    className="absolute right-0 top-0 -translate-y-1/2 font-mono text-stone-300"
                    aria-hidden
                  >
                    &rarr;
                  </span>
                )}
                <span className="font-mono text-[11px] font-semibold tracking-wider text-stone-400">
                  {s.n}
                </span>
                <h3 className="mt-2 font-heading text-xl leading-tight text-codex-text">
                  {s.title}
                </h3>
                <p className="mt-2.5 font-sans text-[13px] leading-[1.65] text-codex-muted">
                  {s.body}
                </p>
                <code className="mt-4 block overflow-x-auto whitespace-nowrap rounded border border-stone-200 bg-stone-50 px-2.5 py-1.5 font-mono text-[10.5px] text-stone-500 no-scrollbar">
                  {s.code}
                </code>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Mobile: vertical staircase */}
        <Reveal delay={80}>
          <ol className="mt-10 space-y-6 lg:hidden">
            {STEPS.map((s) => (
              <li key={s.n} className="border-l-2 border-stone-200 pl-5">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-stone-400">
                  {s.n}
                </span>
                <h3 className="mt-1 font-heading text-lg leading-tight text-codex-text">
                  {s.title}
                </h3>
                <p className="mt-1.5 font-sans text-[13px] leading-[1.65] text-codex-muted">
                  {s.body}
                </p>
                <code className="mt-3 block overflow-x-auto whitespace-nowrap rounded border border-stone-200 bg-stone-50 px-2.5 py-1.5 font-mono text-[10.5px] text-stone-500 no-scrollbar">
                  {s.code}
                </code>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
