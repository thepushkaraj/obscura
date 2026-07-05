"use client";

import { Check, Copy, Github } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../Reveal";

const CHECKLIST = [
  "AES-256-GCM encryption in the browser",
  "PBKDF2 key derivation, 600,000 iterations",
  "Fresh random IV per note",
  "Master key held as a non-extractable CryptoKey",
  "Zero server-side access to content",
];

export function CodeProof() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(SNIPPET).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Left: real code */}
          <Reveal className="w-full min-w-0">
            <div className="w-full min-w-0 overflow-hidden rounded-lg border border-stone-200 bg-[#fafaf9] shadow-[0_24px_60px_-44px_rgba(28,25,23,0.4)]">
              <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                </div>
                <span className="font-mono text-[10px] text-stone-500">
                  lib/crypto.ts
                </span>
                <button
                  onClick={copy}
                  className="text-stone-400 transition-colors hover:text-stone-900"
                  aria-label="Copy code"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <pre className="w-full overflow-x-auto p-4 sm:p-5 font-mono text-[10px] sm:text-[11.5px] leading-[1.85] text-stone-700">
                <code>
                  <span className="text-[#8c6b30]">async function</span>{" "}
                  <span className="text-stone-900">encryptNote</span>(
                  {"\n  "}content: <span className="text-emerald-700">string</span>,
                  {"\n  "}masterKey: <span className="text-emerald-700">CryptoKey</span>
                  {"\n"}) {"{"}
                  {"\n  "}
                  <span className="text-stone-400">
                    {"// 12-byte initialization vector, fresh and random per note"}
                  </span>
                  {"\n  "}
                  <span className="text-[#8c6b30]">const</span> iv ={" "}
                  crypto.getRandomValues(
                  {"\n    "}
                  <span className="text-[#8c6b30]">new</span>{" "}
                  <span className="text-emerald-700">Uint8Array(12)</span>
                  {"\n  "});
                  {"\n  "}
                  <span className="text-[#8c6b30]">const</span> encoded ={" "}
                  <span className="text-[#8c6b30]">new</span>{" "}
                  TextEncoder().encode(content);
                  {"\n\n  "}
                  <span className="text-stone-400">
                    {"// AES-GCM, entirely in the browser"}
                  </span>
                  {"\n  "}
                  <span className="text-[#8c6b30]">const</span> ciphertext ={" "}
                  <span className="text-[#8c6b30]">await</span>{" "}
                  crypto.subtle.encrypt(
                  {"\n    "}{"{"} name:{" "}
                  <span className="text-emerald-700">&quot;AES-GCM&quot;</span>, iv {"}"},
                  {"\n    "}masterKey,
                  {"\n    "}encoded
                  {"\n  "});
                  {"\n\n  "}
                  <span className="text-[#8c6b30]">return</span> {"{"}{" "}
                  ciphertext, iv {"}"};{" "}
                  <span className="text-stone-400">
                    {"// only this leaves the device"}
                  </span>
                  {"\n"}{"}"}
                </code>
              </pre>
            </div>
          </Reveal>

          {/* Right: the case */}
          <div className="space-y-6">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-codex-gold">
                Open source
              </p>
              <h2 className="mt-4 font-heading text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-codex-text md:text-[2.6rem]">
                Privacy you can read,{" "}
                <span className="italic text-codex-gold">
                  not just a promise.
                </span>
              </h2>
              <p className="mt-5 max-w-[34rem] font-sans text-[15px] leading-[1.7] text-codex-muted">
                The encryption layer, the client, and the server are all open
                source. Verify the cryptography yourself. This is the
                actual function that encrypts every note.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <ul className="space-y-3">
                {CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="font-sans text-[13.5px] text-stone-600">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={140}>
              <a
                href="https://github.com/thepushkaraj/obscura"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded btn-codex-outline px-6 py-3 text-xs uppercase tracking-[0.08em]"
              >
                <Github className="h-4 w-4" />
                Read the source
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// The real encryptNote from lib/crypto.ts, lightly trimmed for the page.
const SNIPPET = `async function encryptNote(
  content: string,
  masterKey: CryptoKey
) {
  // 12-byte initialization vector, fresh and random per note
  const iv = crypto.getRandomValues(
    new Uint8Array(12)
  );
  const encoded = new TextEncoder().encode(content);

  // AES-GCM, entirely in the browser
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    masterKey,
    encoded
  );

  return { ciphertext, iv }; // only this leaves the device
}`;
