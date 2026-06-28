"use client";

import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { Reveal } from "../Reveal";

/**
 * Hero — asymmetric split.
 * Left (7 cols): the one sentence + the single action.
 * Right (5 cols): the proof. A faithful mock of what your browser holds
 *   (plaintext note + the key derived in memory) vs. what the server stores
 *   (ciphertext only). This is the credibility element, immediately.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* faint technical grid, masked so it fades toward the edges */}
      <div className="pointer-events-none absolute inset-0 bg-grid-paper" aria-hidden />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-4 pb-20 pt-16 sm:px-6 md:pb-28 md:pt-24 lg:grid-cols-12 lg:gap-10">
        {/* ── Left: the message ── */}
        <Reveal className="lg:col-span-7">
          <div className="flex h-full flex-col justify-center">


            <h1 className="font-heading text-[2.6rem] font-normal leading-[1.02] tracking-[-0.03em] text-codex-text sm:text-6xl lg:text-[4.1rem]">
              Write freely.
              <br />
              <span className="italic text-codex-gold">
                The server can&rsquo;t
              </span>{" "}
              read it.
            </h1>

            <p className="mt-7 max-w-[34rem] font-sans text-[15px] leading-[1.7] text-codex-muted sm:text-base">
              Obscura encrypts every note in your browser before it leaves your
              device. The server stores ciphertext only: no keys, no
              plaintext, no way in, even with full database access. <br /> <br /> Open source
              and self-hostable, so the privacy is verifiable.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/auth"
                className="group inline-flex items-center justify-center gap-2 rounded btn-codex-gold px-7 py-3.5 text-xs uppercase tracking-[0.08em]"
              >
                Start writing
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://github.com/thepushkaraj/obscura"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded btn-codex-outline px-6 py-3.5 text-xs uppercase tracking-[0.08em]"
              >
                <Github className="h-4 w-4" />
                View source
              </a>
            </div>


          </div>
        </Reveal>

        {/* ── Right: the proof ── */}
        <Reveal
          className="lg:col-span-5"
          delay={120}
        >
          <HeroProof />
        </Reveal>
      </div>
    </section>
  );
}

/**
 * The proof mockup. Two stacked panes:
 *  - YOUR BROWSER: the readable note + the key held only in memory (non-extractable)
 *  - THE SERVER: what's actually stored — an opaque ciphertext blob
 */
function HeroProof() {
  return (
    <div className="relative">
      {/* soft anchor shadow to seat the mock on the grid */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-stone-900/[0.03] blur-2xl"
        aria-hidden
      />

      {/* YOUR BROWSER */}
      <div className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-[0_24px_60px_-40px_rgba(28,25,23,0.45)]">
        <div className="flex items-center justify-between border-b border-stone-100 bg-stone-50/70 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-1.5 w-1.5 items-center justify-center rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-600">
              Your browser
            </span>
          </div>
          <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-700">
            Plaintext
          </span>
        </div>
        <div className="space-y-3 p-5">
          <h3 className="font-heading text-lg leading-tight text-codex-text">
            Q3 plan: the privacy bet
          </h3>
          <p className="font-sans text-[12.5px] leading-[1.65] text-codex-muted">
            Competitors can&rsquo;t match our model without giving up
            server-side access. Lead with that.
          </p>
        </div>
      </div>

      {/* transit arrow */}
      <div className="my-2.5 flex items-center justify-center gap-2 pl-1">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-stone-400">
          syncs as
        </span>
        <span className="text-stone-300">&darr;</span>
      </div>

      {/* THE SERVER */}
      <div className="overflow-hidden rounded-lg border border-stone-200 bg-[#f6f5f3]">
        <div className="flex items-center justify-between border-b border-stone-200/70 bg-stone-100/50 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-1.5 w-1.5 items-center justify-center rounded-full bg-stone-400" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              The server
            </span>
          </div>
          <span className="rounded border border-stone-300 bg-stone-200/60 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-stone-500">
            Ciphertext only
          </span>
        </div>
        <div className="p-4">
          <p className="break-all font-mono text-[10px] leading-[1.9] text-stone-500 select-all">
            9f3a2c8e0d1b4a7f5e2c9d6b3a0f7e4c1d8b5a2f9e6c3d0b7a4f1e8c5d2b9a6f3e0c7d4b1a8f5e2c9d6b3a0f7e4c1d8b5a2f9e6c3d0b7a4f1e8c5d2b9a6f3e0c7d4b1a8f5e2c9d6b3a0f7e4c1d8b5a2f9e6c3d0b7a4f
          </p>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-stone-400">
        Without your password, this is just bytes.
      </p>
    </div>
  );
}
