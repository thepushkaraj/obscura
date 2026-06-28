import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../Reveal";

/**
 * FinalCTA — the closer. A distinct dark (ink) moment, not a centered white
 * card and not a gradient. One promise restated, one button, one reassurance.
 */
export function FinalCTA() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="bg-ink-panel relative overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-12 md:py-20">
            {/* faint grid + a single gold node, nothing more */}
            <div className="relative z-10 mx-auto max-w-2xl space-y-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">
                Your ideas deserve a private home
              </p>
              <h2 className="font-heading text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-stone-100 sm:text-[2.75rem]">
                Start writing where{" "}
                <span className="italic text-[#c89a4a]">
                  no one else can read.
                </span>
              </h2>
              <p className="mx-auto max-w-md font-sans text-[14px] leading-[1.7] text-stone-400">
                No tracking. No server-side keys. Free, open source, and
                encrypted by default.
              </p>
              <div className="pt-2">
                <Link
                  href="/auth"
                  className="group inline-flex items-center justify-center gap-2 rounded btn-codex-gold-on-ink px-8 py-3.5 text-xs uppercase tracking-[0.08em]"
                >
                  Start writing for free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
