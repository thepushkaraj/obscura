"use client";

import { Check, Copy, Terminal } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../Reveal";

const LINES: { prompt?: string; comment?: string; copyId?: string }[] = [
  { prompt: "git clone github.com/thepushkaraj/obscura", copyId: "clone" },
  { prompt: "cd obscura" },
  { prompt: "cp .env.example .env.local", copyId: "cp" },
  { comment: "# Add your Supabase credentials to .env.local" },
  { prompt: "npm install && npm run dev" },
];

export function SelfHost() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return (
    <section className="relative border-t border-stone-200/70 bg-white py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          {/* Left: the case */}
          <div className="space-y-6">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-codex-gold">
                Self-host
              </p>
              <h2 className="mt-4 font-heading text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-codex-text md:text-[2.6rem]">
                Run it yourself,{" "}
                <span className="italic text-codex-gold">in minutes.</span>
              </h2>
              <p className="mt-5 max-w-[30rem] font-sans text-[15px] leading-[1.7] text-codex-muted">
                Because encryption never depends on the server, hosting it
                yourself doesn&rsquo;t weaken anything. Same primitives, your
                infrastructure, your data.
              </p>
            </Reveal>
          </div>

          {/* Right: terminal */}
          <Reveal delay={80}>
            <div className="overflow-hidden rounded-lg border border-stone-200 bg-[#fafaf9] shadow-[0_24px_60px_-44px_rgba(28,25,23,0.4)]">
              <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-stone-500" />
                  <span className="font-mono text-[10px] font-medium text-stone-500">
                    terminal
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-stone-300" />
                  <span className="h-2 w-2 rounded-full bg-stone-300" />
                  <span className="h-2 w-2 rounded-full bg-stone-300" />
                </div>
              </div>

              <div className="space-y-3.5 p-5 font-mono text-[12px] leading-relaxed text-stone-700 sm:p-6">
                {LINES.map((line, i) =>
                  line.comment ? (
                    <p key={i} className="select-none text-[11px] text-stone-400">
                      {line.comment}
                    </p>
                  ) : (
                    <div key={i} className="flex items-start justify-between gap-4">
                      <p>
                        <span className="select-none font-bold text-stone-400">
                          ${" "}
                        </span>
                        {line.prompt}
                      </p>
                      {line.copyId && line.prompt && (
                        <button
                          onClick={() => copy(line.prompt!, line.copyId!)}
                          className="-mr-1 shrink-0 p-1 text-stone-400 transition-colors hover:text-stone-900"
                          aria-label="Copy command"
                        >
                          {copied === line.copyId ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  ),
                )}

                <p className="flex items-center gap-2 pt-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-emerald-700">
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Running on http://localhost:3000
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
