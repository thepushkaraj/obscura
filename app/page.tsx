import { ArrowRight, Check, Github, Lock, Shield, Zap } from "lucide-react";
import { Sora, Manrope, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { EncryptionDemo } from "./components/EncryptionDemo";
import { Reveal } from "./components/Reveal";

const heading = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700", "800"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export default function Home() {
  return (
    <div
      className={`${heading.variable} ${body.variable} ${mono.variable} min-h-screen bg-[#FAFAF8] text-stone-800`}
    >
      {/* ────────────────────────── NAV ────────────────────────── */}
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-amber-600" />
          <span className="font-[var(--font-heading)] text-[15px] font-bold tracking-tight">
            Obscura
          </span>
        </Link>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/thepushkaraj/obscura"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-[13px] font-medium text-stone-400 transition-colors hover:text-stone-700 sm:flex"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <Link
            href="/auth"
            className="rounded-full bg-stone-900 px-5 py-2 text-[13px] font-semibold text-white transition-all hover:bg-stone-800 hover:scale-105"
          >
            Sign in
          </Link>
        </div>
      </nav>

      {/* ────────────────────────── HERO ────────────────────────── */}
      <section className="relative overflow-hidden pb-20 pt-16 md:pt-24">
        {/* Sophisticated background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-100/40 via-stone-50/20 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="relative mx-auto w-full max-w-6xl px-6">
          {/* Centered headline */}
          <div className="mx-auto max-w-4xl text-center">
            <div className="motion-safe:animate-[fade-in_0.5s_ease-out_both] inline-flex items-center gap-2 rounded-full border border-stone-200/50 bg-white/50 px-4 py-1.5 text-[13px] font-medium text-stone-600 shadow-sm backdrop-blur-md">
              <Lock className="h-3.5 w-3.5 text-amber-500" />
              Zero-knowledge encryption, right in your browser
            </div>

            <h1 className="motion-safe:animate-[fade-in-up_0.6s_ease-out_0.1s_both] mt-8 font-[var(--font-heading)] text-5xl font-extrabold leading-[1.05] tracking-tight text-stone-900 sm:text-6xl md:text-7xl">
              Your thoughts, <br className="hidden sm:block" />
              <span className="relative whitespace-nowrap">
                <span className="relative z-10 bg-gradient-to-br from-stone-900 via-stone-700 to-stone-800 bg-clip-text text-transparent">cryptographically</span>
                <svg className="absolute -bottom-2 left-0 -z-10 h-3 w-full text-amber-300/50" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" /></svg>
              </span>{" "}
              secured.
            </h1>

            <p className="motion-safe:animate-[fade-in-up_0.6s_ease-out_0.25s_both] mx-auto mt-6 max-w-2xl font-[var(--font-body)] text-[17px] leading-relaxed text-stone-500 sm:text-lg">
              Obscura encrypts your notes before they ever leave your device.
              Open source, self-hostable, and designed so that absolutely no one can read what you write.
            </p>

            <div className="motion-safe:animate-[fade-in-up_0.6s_ease-out_0.4s_both] mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/auth"
                className="group flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-[15px] font-semibold text-white shadow-xl shadow-stone-900/10 transition-all hover:bg-stone-800 hover:shadow-2xl hover:shadow-stone-900/20 hover:-translate-y-0.5"
              >
                Start writing
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://github.com/thepushkaraj/obscura"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-stone-200 bg-white/50 px-6 py-3.5 text-[15px] font-medium text-stone-700 backdrop-blur-sm transition-all hover:border-stone-300 hover:bg-white hover:shadow-sm"
              >
                <Github className="h-4 w-4" />
                View source
              </a>
            </div>
          </div>

          {/* Hero visual — the app itself */}
          {/* <div className="motion-safe:animate-[fade-in-up_0.8s_ease-out_0.5s_both] relative mx-auto mt-16 max-w-4xl pb-10">
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-b from-amber-200/30 to-transparent blur-xl" />
            <div className="relative rounded-2xl border border-stone-200/60 bg-white/40 p-2 shadow-2xl shadow-stone-200/50 backdrop-blur-xl">
              <div className="rounded-xl border border-stone-200/50 bg-white overflow-hidden">
                <EncryptionDemo />
              </div>
            </div>
            <p className="mt-6 text-center font-[var(--font-mono)] text-[11px] font-medium tracking-widest text-stone-400">
              ↑ LIVE — NOTES ENCRYPT AND DECRYPT IN REAL TIME
            </p>
          </div> */}
        </div>
      </section>

      {/* ────────────────── YOUR BROWSER vs THE SERVER ────────────────── */}
      <section className="relative z-10 -mt-10">
        <div className="mx-auto w-full max-w-6xl px-6 py-10">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-stone-200/60 bg-white/60 shadow-2xl shadow-stone-200/50 backdrop-blur-xl">
              <div className="grid md:grid-cols-2">
                {/* Left: what you see */}
                <div className="relative p-8 md:p-12">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-transparent" />
                  <div className="relative">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/50 bg-emerald-50 px-3 py-1 text-[12px] font-semibold uppercase tracking-widest text-emerald-600">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Your Device
                    </div>
                    <div className="mt-8 rounded-2xl border border-stone-200/50 bg-white p-6 shadow-sm">
                      <p className="text-[18px] font-bold leading-snug text-stone-800">
                        Project Northstar — Q3 Plan
                      </p>
                      <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
                        We&apos;re betting everything on the privacy angle.
                        Competitors won&apos;t match our encryption model because it
                        requires giving up server-side access.
                      </p>
                      {/* <div className="mt-5 space-y-2 text-[14px] text-stone-500">
                        <p className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500"/> Ship Argon2id key derivation by August</p>
                        <p className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500"/> Kill the analytics pipeline entirely</p>
                      </div> */}
                    </div>
                  </div>
                </div>

                {/* Right: what the server sees */}
                <div className="relative border-t border-stone-200/60 p-8 md:border-l md:border-t-0 md:p-12">
                  <div className="absolute inset-0 bg-stone-50/80" />
                  <div className="relative">
                    <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-100 px-3 py-1 text-[12px] font-semibold uppercase tracking-widest text-stone-500">
                      <div className="h-1.5 w-1.5 rounded-full bg-stone-400" />
                      The Database
                    </div>
                    <div className="mt-8 rounded-2xl border border-stone-200/50 bg-stone-100/50 p-6 shadow-inner">
                      <p className="break-all font-[var(--font-mono)] text-[13px] leading-relaxed text-stone-400">
                        dB2f9xQm3q9rY1Nf6aFqK2z8xS92JwPm0h9nZfQK5Vw2mR1eYf3xU7pL2tS9KxtW1zL8pQ5nY4kM2dQ3vA7hR0cB6sFxqN8wJ2yK5mD9vR3tL7pH0nB4fX6cS1aE8gW2iU5oY9rT3jM7bK0lF4hZ6dQ8nA2pC5wV9xJ1sG7mE3uI6kO0yR4tH8qB2fL5cN9v
                      </p>
                    </div>
                    <p className="mt-6 flex items-center gap-2 font-[var(--font-mono)] text-[12px] text-stone-500">
                      <Lock className="h-3.5 w-3.5" />
                      Zero knowledge. Just encrypted bytes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ────────────────── HOW IT WORKS — visual flow ────────────────── */}
      <section className="relative bg-stone-50/50">
        {/* Subtle warm bg */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />

        <div className="relative mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-[12px] font-medium text-stone-600 shadow-sm">
                <Shield className="h-3.5 w-3.5 text-stone-400" />
                The Architecture
              </div>
              <h2 className="mt-6 font-[var(--font-heading)] text-3xl font-bold tracking-tight md:text-4xl">
                How Obscura protects your notes
              </h2>
              <p className="mx-auto mt-4 max-w-lg font-[var(--font-body)] text-[16px] leading-relaxed text-stone-500">
                Your password never leaves your device. Here&apos;s the full
                chain from thought to encrypted storage.
              </p>
            </div>
          </Reveal>

          <Reveal stagger className="mt-16 grid gap-6 md:grid-cols-3">
            {/* Step 1 */}
            <div className="group relative rounded-3xl border border-stone-200/60 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-50/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <span className="font-[var(--font-heading)] text-lg font-bold">1</span>
                </div>
                <h3 className="mt-6 font-[var(--font-heading)] text-[18px] font-bold text-stone-800">
                  You type your password
                </h3>
                <p className="mt-3 font-[var(--font-body)] text-[14px] leading-relaxed text-stone-500">
                  PBKDF2 with 600,000 iterations derives a key from it. This
                  unlocks your master key, which never leaves the browser.
                </p>
                <div className="mt-6 rounded-xl bg-stone-50 px-4 py-3 font-[var(--font-mono)] text-[12px] text-stone-500 transition-colors group-hover:bg-amber-50 group-hover:text-amber-700">
                  password → PBKDF2 → master key
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="group relative rounded-3xl border border-stone-200/60 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-50/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition-transform group-hover:scale-110 group-hover:-rotate-3">
                  <span className="font-[var(--font-heading)] text-lg font-bold">2</span>
                </div>
                <h3 className="mt-6 font-[var(--font-heading)] text-[18px] font-bold text-stone-800">
                  Each note is encrypted
                </h3>
                <p className="mt-3 font-[var(--font-body)] text-[14px] leading-relaxed text-stone-500">
                  AES-256-GCM with a fresh IV per note. Encryption runs
                  entirely in your browser using the Web Crypto API.
                </p>
                <div className="mt-6 rounded-xl bg-stone-50 px-4 py-3 font-[var(--font-mono)] text-[12px] text-stone-500 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-700">
                  note + key + IV → AES-256-GCM → ciphertext
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="group relative rounded-3xl border border-stone-200/60 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sky-50/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <span className="font-[var(--font-heading)] text-lg font-bold">3</span>
                </div>
                <h3 className="mt-6 font-[var(--font-heading)] text-[18px] font-bold text-stone-800">
                  Only ciphertext syncs
                </h3>
                <p className="mt-3 font-[var(--font-body)] text-[14px] leading-relaxed text-stone-500">
                  The server stores encrypted blobs. Even with full database
                  access, your notes remain unreadable without your password.
                </p>
                <div className="mt-6 rounded-xl bg-stone-50 px-4 py-3 font-[var(--font-mono)] text-[12px] text-stone-500 transition-colors group-hover:bg-sky-50 group-hover:text-sky-700">
                  ciphertext → server → just bytes
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ────────────────── FEATURES — two-column, visual ────────────────── */}
      <section className="border-y border-stone-200 bg-white relative overflow-hidden">
        <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-sky-50/50 blur-[100px]" />
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <Reveal>
            <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
              {/* Left — open source code */}
              <div className="group relative overflow-hidden rounded-3xl border border-stone-200/60 bg-[#1C1C1E] shadow-2xl shadow-stone-200/50 transition-all hover:shadow-3xl hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative flex items-center gap-2 border-b border-white/[0.06] px-5 py-3.5 transition-colors group-hover:bg-white/[0.02]">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-white/10 transition-colors group-hover:bg-[#FF5F57]" />
                    <div className="h-3 w-3 rounded-full bg-white/10 transition-colors group-hover:bg-[#FEBC2E]" />
                    <div className="h-3 w-3 rounded-full bg-white/10 transition-colors group-hover:bg-[#28C840]" />
                  </div>
                  <span className="ml-3 font-[var(--font-mono)] text-[12px] font-medium text-white/30 transition-colors group-hover:text-white/50">
                    lib/crypto.ts
                  </span>
                </div>
                <pre className="relative overflow-x-auto p-6 font-[var(--font-mono)] text-[13px] leading-[2]">
                  <code>
                    <span className="text-sky-400">async function</span>{" "}
                    <span className="text-amber-300">encryptNote</span>
                    <span className="text-white/30">(</span>
                    {"\n"}
                    {"  "}
                    <span className="text-white/60">content</span>
                    <span className="text-white/30">: </span>
                    <span className="text-emerald-400">string</span>
                    <span className="text-white/30">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-white/60">masterKey</span>
                    <span className="text-white/30">: </span>
                    <span className="text-emerald-400">CryptoKey</span>
                    {"\n"}
                    <span className="text-white/30">{")"} {"{"}</span>
                    {"\n"}
                    {"  "}
                    <span className="text-sky-400">const</span>{" "}
                    <span className="text-white/60">iv</span>
                    <span className="text-white/30"> = </span>
                    <span className="text-white/60">crypto</span>
                    <span className="text-white/30">.</span>
                    <span className="text-amber-300">getRandomValues</span>
                    <span className="text-white/30">(...)</span>
                    {"\n\n"}
                    {"  "}
                    <span className="text-sky-400">return</span>{" "}
                    <span className="text-white/60">crypto</span>
                    <span className="text-white/30">.</span>
                    <span className="text-white/60">subtle</span>
                    <span className="text-white/30">.</span>
                    <span className="text-amber-300">encrypt</span>
                    <span className="text-white/30">(</span>
                    {"\n"}
                    {"    "}
                    <span className="text-white/30">{"{"} </span>
                    <span className="text-white/60">name</span>
                    <span className="text-white/30">: </span>
                    <span className="text-emerald-400">&quot;AES-GCM&quot;</span>
                    <span className="text-white/30">, </span>
                    <span className="text-white/60">iv</span>
                    <span className="text-white/30"> {"}"}</span>
                    {"\n"}
                    {"  "}
                    <span className="text-white/30">)</span>
                    {"\n"}
                    <span className="text-white/30">{"}"}</span>
                  </code>
                </pre>
              </div>

              {/* Right — text */}
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-[12px] font-medium text-stone-600 shadow-sm">
                  <Github className="h-3.5 w-3.5 text-stone-400" />
                  Open Source
                </div>
                <h2 className="mt-6 font-[var(--font-heading)] text-4xl font-bold tracking-tight md:text-5xl md:leading-[1.1]">
                  Fully open source.
                  <br />
                  <span className="bg-gradient-to-r from-stone-400 to-stone-300 bg-clip-text text-transparent">
                    Audit everything.
                  </span>
                </h2>
                <p className="mt-5 font-[var(--font-body)] text-[16px] leading-relaxed text-stone-500">
                  The encryption layer, the server, the client — all open
                  source. Privacy you can verify by reading the code, not by
                  trusting a marketing page.
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    "AES-256-GCM encryption in the browser",
                    "PBKDF2 key derivation with 600,000 iterations",
                    "Zero server-side access to content",
                    "Self-hostable on your own infrastructure",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-[15px]"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      </div>
                      <span className="font-[var(--font-body)] font-medium text-stone-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
                <a
                  href="https://github.com/thepushkaraj/obscura"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-10 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-6 py-3 text-[14px] font-semibold text-stone-700 shadow-sm transition-all hover:border-stone-300 hover:bg-stone-50 hover:shadow-md hover:-translate-y-0.5"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ────────────────── SELF-HOST ────────────────── */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="relative mx-auto w-full max-w-6xl px-6 py-20 md:py-32">
          <Reveal>
            <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-wider text-amber-400 backdrop-blur-sm">
                  <Zap className="h-3.5 w-3.5" />
                  Self-host
                </div>
                <h2 className="mt-6 font-[var(--font-heading)] text-4xl font-bold tracking-tight md:text-5xl md:leading-[1.1]">
                  Get Started
                  <br />
                  <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">in minutes.</span>
                </h2>
                <p className="mt-5 max-w-md font-[var(--font-body)] text-[16px] leading-relaxed text-stone-400">
                  Run Obscura yourself. Encryption stays client-side,
                  so hosting it yourself doesn&apos;t weaken anything.
                </p>
              </div>

              {/* Terminal */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/50 shadow-2xl shadow-black/50 backdrop-blur-xl transition-all hover:shadow-3xl hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative flex items-center gap-2 border-b border-white/10 px-5 py-3.5 transition-colors group-hover:bg-white/5">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                    <div className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                    <div className="h-3 w-3 rounded-full bg-[#28C840]" />
                  </div>
                  <span className="ml-3 font-[var(--font-mono)] text-[12px] font-medium text-white/40 transition-colors group-hover:text-white/60">
                    terminal
                  </span>
                </div>
                <div className="relative p-6 font-[var(--font-mono)] text-[14px] leading-[2.2]">
                  <p>
                    <span className="text-white/30">$</span>{" "}
                    <span className="text-white/80">
                      git clone github.com/thepushkaraj/obscura
                    </span>
                  </p>
                  <p>
                    <span className="text-white/30">$</span>{" "}
                    <span className="text-white/80">cd obscura</span>
                  </p>
                  <p>
                    <span className="text-white/30">$</span>{" "}
                    <span className="text-white/80">
                      cp .env.example .env.local
                    </span>
                  </p>
                  <p className="text-white/60 text-[12px]">
                    # Add your Supabase credentials
                  </p>
                  <p>
                    <span className="text-white/30">$</span>{" "}
                    <span className="text-white/80">
                      npm install && npm run dev
                    </span>
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-emerald-400/90">
                    <Check className="h-4 w-4" /> Running on http://localhost:3000
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ────────────────── CTA ────────────────── */}
      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-32">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-stone-900 px-8 py-20 text-center shadow-2xl md:px-16 md:py-24">
              {/* Subtle background pattern */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />

              <div className="relative z-10">
                <h2 className="font-[var(--font-heading)] text-4xl font-bold tracking-tight text-white md:text-5xl">
                  Your ideas deserve a private home.
                </h2>
                <p className="mx-auto mt-6 max-w-xl font-[var(--font-body)] text-[17px] leading-relaxed text-stone-400">
                  No tracking. No ads. No server-side access to your content.
                  Free, open source, and encrypted by default.
                </p>
                <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
                  <Link
                    href="/auth"
                    className="group flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-bold text-stone-900 shadow-xl transition-all hover:bg-amber-50 hover:shadow-2xl hover:shadow-white/10 hover:-translate-y-0.5"
                  >
                    Start writing for free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href="https://github.com/thepushkaraj/obscura"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-[15px] font-medium text-stone-300 backdrop-blur-sm transition-all hover:bg-white/10 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    Star on GitHub
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ────────────────── FOOTER ────────────────── */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8 text-[13px] text-stone-500">
          <div className="flex items-center gap-2.5">
            <Shield className="h-4 w-4 text-stone-400" />
            <span className="font-semibold text-stone-700">Obscura</span>
          </div>
          <span className="hidden sm:block font-medium">
            Privacy enforced by cryptography.
          </span>
          <a
            href="https://github.com/thepushkaraj/obscura"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-medium transition-colors hover:text-stone-900"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
