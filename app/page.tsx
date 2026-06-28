"use client";

import { useState } from "react";
import { 
  ArrowRight, 
  Check, 
  Github, 
  Lock, 
  Terminal, 
  Copy, 
  Server, 
  Database, 
  Layers 
} from "lucide-react";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { Reveal } from "./components/Reveal";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// Typography
const heading = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export default function Home() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <div
      className={`${heading.variable} ${body.variable} ${mono.variable} min-h-screen bg-codex-bg text-codex-text font-sans antialiased relative`}
    >
      {/* Background soft lighting */}
      <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-full bg-gradient-to-b from-stone-100/40 via-transparent to-transparent" />

      <Navbar />

      {/* ────────────────────────── HERO SECTION ────────────────────────── */}
      <section className="relative pt-20 pb-24 md:pt-32 md:pb-36">
        <div className="relative mx-auto w-full max-w-4xl px-4 sm:px-6 text-center">
          <div className="space-y-6">
            <h1 className="font-heading text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.08] tracking-tight text-codex-text max-w-3xl mx-auto">
              Your thoughts, <br className="hidden sm:inline" />
              <span className="font-heading italic text-codex-gold">
                cryptographically
              </span>{" "}
              secured.
            </h1>

            <p className="font-sans text-[15.5px] sm:text-base leading-relaxed text-codex-muted max-w-xl mx-auto pt-2">
              Obscura encrypts your notes before they ever leave your device. Open source, self-hostable, and designed so that absolutely no one can read what you write.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full sm:w-auto">
              <Link
                href="/auth"
                className="group flex items-center justify-center gap-2 rounded btn-codex-gold px-8 py-3.5 text-xs uppercase tracking-wider w-full sm:w-auto"
              >
                Start writing
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://github.com/thepushkaraj/obscura"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded btn-codex-outline px-6 py-3.5 text-xs uppercase tracking-wider w-full sm:w-auto"
              >
                <Github className="h-4.5 w-4.5" />
                View source
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────── YOUR BROWSER vs THE SERVER ────────────────── */}
      <section className="relative border-y border-stone-200/60 bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 rounded border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-[10px] text-codex-muted uppercase tracking-widest shadow-sm">
                YOUR BROWSER vs THE SERVER
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-normal text-codex-text">
                Your thoughts, cryptographically protected
              </h2>
              <p className="text-xs sm:text-sm text-codex-muted leading-relaxed">
                Even with full database access, your notes remain unreadable without your password.
              </p>
            </div>
          </Reveal>

          {/* Simple split grid separated by a single vertical line */}
          <Reveal>
            <div className="grid md:grid-cols-2 border border-stone-200 divide-y md:divide-y-0 md:divide-x divide-stone-200 bg-white overflow-hidden rounded-lg">
              {/* Left Column: Device Plaintext */}
              <div className="p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Server className="h-4 w-4 text-emerald-600" />
                      <span className="font-mono text-[10px] font-semibold text-stone-750 uppercase tracking-wider">
                        Your Device
                      </span>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-emerald-700 uppercase bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">
                      Plaintext
                    </span>
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl text-codex-text">
                    Project Obscura — Q3 Plan
                  </h3>
                  <p className="font-sans text-xs sm:text-[13.5px] text-codex-muted leading-relaxed">
                    We&apos;re betting everything on the privacy angle. Competitors won&apos;t match our encryption model because it requires giving up server-side access.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-stone-500 font-mono border-t border-stone-100 pt-4 mt-6">
                  <Lock className="h-3.5 w-3.5 text-emerald-600" />
                  Key derived and stored strictly in browser memory
                </div>
              </div>

              {/* Right Column: Server Ciphertext */}
              <div className="p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Database className="h-4 w-4 text-stone-600" />
                      <span className="font-mono text-[10px] font-semibold text-stone-750 uppercase tracking-wider">
                        The Database
                      </span>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-stone-600 uppercase bg-stone-100 border border-stone-200 px-2 py-0.5 rounded">
                      Encrypted blobs
                    </span>
                  </div>
                  <div className="font-mono text-[10px] sm:text-xs text-stone-600 break-all leading-loose p-4 bg-stone-50 border border-stone-200 rounded select-all no-scrollbar">
                    db_payload: {"{"}
                    <br />
                    &nbsp;&nbsp;&quot;ciphertext&quot;: &quot;dB2f9xQm3q9rY1Nf6aFqK2z8xS92JwPm0h9nZfQK5Vw2mR1eYf3xU7pL2tS9KxtW1zL8pQ5nY4kM2dQ3vA7hR0cB6sFxqN8wJ2yK5mD9vR3tL7pH0nB4fX6cS1aE8gW2iU5oY9rT3jM7bK0lF4hZ6dQ8nA2pC5wV9xJ1sG7mE3uI6kO0yR4tH8qB2fL5cN9v&quot;
                    <br />
                    {"}"}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-stone-500 font-mono border-t border-stone-100 pt-4 mt-6">
                  <Layers className="h-3.5 w-3.5 text-stone-500" />
                  Zero knowledge. Just encrypted bytes.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ────────────────── HOW IT WORKS ARCHITECTURE ────────────────── */}
      <section className="relative py-20 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 rounded border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-[10px] text-codex-gold uppercase tracking-widest">
                The Architecture
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-normal text-codex-text">
                How Obscura protects your notes
              </h2>
              <p className="text-xs sm:text-sm text-codex-muted leading-relaxed">
                Your password never leaves your device. Here&apos;s the full chain from thought to encrypted storage.
              </p>
            </div>
          </Reveal>

          {/* 3-column horizontal grid layout separated by lines */}
          <Reveal>
            <div className="grid lg:grid-cols-3 border border-stone-200 divide-y lg:divide-y-0 lg:divide-x divide-stone-200 bg-white rounded-lg overflow-hidden">
              {/* Step 1 */}
              <div className="p-6 sm:p-8 space-y-4 flex flex-col justify-between min-h-[220px]">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-stone-400">01</span>
                  <h3 className="font-heading text-lg sm:text-xl text-codex-text">You type your password</h3>
                  <p className="font-sans text-[12.5px] sm:text-[13px] text-codex-muted leading-relaxed">
                    PBKDF2 with 600,000 iterations derives a key from it. This unlocks your master key, which never leaves the browser.
                  </p>
                </div>
                <div className="font-mono text-[9.5px] sm:text-[10px] text-stone-500 bg-stone-50 p-2.5 border border-stone-200 overflow-x-auto whitespace-nowrap no-scrollbar text-center">
                  password &rarr; PBKDF2 &rarr; master key
                </div>
              </div>

              {/* Step 2 */}
              <div className="p-6 sm:p-8 space-y-4 flex flex-col justify-between min-h-[220px]">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-stone-400">02</span>
                  <h3 className="font-heading text-lg sm:text-xl text-codex-text">Each note is encrypted</h3>
                  <p className="font-sans text-[12.5px] sm:text-[13px] text-codex-muted leading-relaxed">
                    AES-256-GCM with a fresh IV per note. Encryption runs entirely in your browser using the Web Crypto API.
                  </p>
                </div>
                <div className="font-mono text-[9.5px] sm:text-[10px] text-stone-500 bg-stone-50 p-2.5 border border-stone-200 overflow-x-auto whitespace-nowrap no-scrollbar text-center">
                  note + key + IV &rarr; AES-GCM &rarr; ciphertext
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-6 sm:p-8 space-y-4 flex flex-col justify-between min-h-[220px]">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-stone-400">03</span>
                  <h3 className="font-heading text-lg sm:text-xl text-codex-text">Only ciphertext syncs</h3>
                  <p className="font-sans text-[12.5px] sm:text-[13px] text-codex-muted leading-relaxed">
                    The server stores encrypted blobs. Even with full database access, your notes remain unreadable without your password.
                  </p>
                </div>
                <div className="font-mono text-[9.5px] sm:text-[10px] text-stone-500 bg-stone-50 p-2.5 border border-stone-200 overflow-x-auto whitespace-nowrap no-scrollbar text-center">
                  ciphertext &rarr; server &rarr; just bytes
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ────────────────── CODE PROOF AUDITING ────────────────── */}
      <section className="relative border-t border-stone-200/60 bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            
            {/* Left: Code Block */}
            <Reveal>
              <div className="border border-stone-200 rounded-lg overflow-hidden bg-[#fafaf9]">
                {/* Editor Top Control Bar */}
                <div className="flex items-center justify-between bg-stone-50 border-b border-stone-200 px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-stone-300" />
                    <div className="h-1.5 w-1.5 rounded-full bg-stone-300" />
                    <div className="h-1.5 w-1.5 rounded-full bg-stone-300" />
                  </div>
                  <span className="font-mono text-[10px] text-stone-500">lib/crypto.ts</span>
                </div>
                {/* Code Body */}
                <pre className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs text-stone-700 leading-relaxed overflow-x-auto">
                  <code>
                    <span className="text-[#8c6b30]">async function</span> <span className="text-stone-900">encryptNote</span>(
                    <br />
                    &nbsp;&nbsp;content: <span className="text-emerald-700">string</span>,
                    <br />
                    &nbsp;&nbsp;masterKey: <span className="text-emerald-700">CryptoKey</span>
                    <br />
                    ) {"{"}
                    <br />
                    &nbsp;&nbsp;<span className="text-[#8c6b30]">const</span> iv = crypto.getRandomValues(<span className="text-emerald-700">new Uint8Array(12)</span>);
                    <br />
                    &nbsp;&nbsp;<span className="text-[#8c6b30]">const</span> encoded = <span className="text-[#8c6b30]">new</span> TextEncoder().encode(content);
                    <br />
                    <br />
                    &nbsp;&nbsp;<span className="text-stone-400">{"// AES-GCM encryption in-browser"}</span>
                    <br />
                    &nbsp;&nbsp;<span className="text-[#8c6b30]">const</span> ciphertext = <span className="text-[#8c6b30]">await</span> crypto.subtle.encrypt(
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;{"{"} name: <span className="text-emerald-700">&quot;AES-GCM&quot;</span>, iv {"}"},
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;masterKey,
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;encoded
                    <br />
                    &nbsp;&nbsp;);
                    <br />
                    &nbsp;&nbsp;<span className="text-[#8c6b30]">return</span> {"{"} ciphertext, iv {"}"};
                    <br />
                    {"}"}
                  </code>
                </pre>
              </div>
            </Reveal>

            {/* Right: Copy Description */}
            <div className="space-y-6 lg:pl-4">
              <div className="inline-flex items-center gap-2 rounded border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-[10px] text-codex-gold uppercase tracking-widest">
                Open Source
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-normal leading-[1.1] text-codex-text">
                Fully open source. <br className="hidden sm:inline" />
                <span className="italic text-codex-gold">Audit everything.</span>
              </h2>
              <p className="font-sans text-[14px] sm:text-[14.5px] text-codex-muted leading-relaxed">
                The encryption layer, the server, the client — all open source. Privacy you can verify by reading the code, not by trusting a marketing page.
              </p>
              
              <ul className="space-y-3 pt-2">
                {[
                  "AES-256-GCM encryption in the browser",
                  "PBKDF2 key derivation with 600,000 iterations",
                  "Zero server-side access to content",
                  "Self-hostable on your own infrastructure",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[13px]">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 border border-emerald-250 text-emerald-750">
                      <Check className="h-2.5 w-2.5" />
                    </div>
                    <span className="font-sans text-stone-600">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href="https://github.com/thepushkaraj/obscura"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded btn-codex-outline px-6 py-3 text-xs uppercase tracking-wider"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────── TERMINAL / SELF-HOSTING ────────────────── */}
      <section className="relative py-20 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
            
            {/* Left Description */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-[10px] text-codex-muted uppercase tracking-widest">
                Self-host
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-normal leading-[1.1] text-codex-text">
                Get Started <br className="hidden sm:inline" />
                <span className="italic text-codex-gold">in minutes.</span>
              </h2>
              <p className="font-sans text-[14.5px] text-codex-muted leading-relaxed">
                Run Obscura yourself. Encryption stays client-side, so hosting it yourself doesn&apos;t weaken anything.
              </p>
            </div>

            {/* Right Interactive Terminal */}
            <Reveal>
              <div className="border border-stone-200 rounded-lg overflow-hidden bg-[#fafaf9]">
                {/* Terminal Header */}
                <div className="flex items-center justify-between bg-stone-50 border-b border-stone-200 px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-stone-500" />
                    <span className="font-mono text-[10px] text-stone-500 font-medium">terminal</span>
                  </div>
                  <div className="flex gap-1">
                    <div className="h-1.5 w-1.5 rounded-full bg-stone-300" />
                    <div className="h-1.5 w-1.5 rounded-full bg-stone-300" />
                    <div className="h-1.5 w-1.5 rounded-full bg-stone-300" />
                  </div>
                </div>

                {/* Terminal Body */}
                <div className="p-4 sm:p-6 font-mono text-[11px] sm:text-xs leading-loose text-stone-700 space-y-4 overflow-x-auto">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-stone-400 font-bold select-none">$</span> git clone github.com/thepushkaraj/obscura
                    </div>
                    <button
                      onClick={() => handleCopy("git clone github.com/thepushkaraj/obscura", "clone")}
                      className="text-stone-400 hover:text-stone-900 transition-colors cursor-pointer p-2 -mr-2 -mt-1.5"
                      title="Copy command"
                    >
                      {copiedText === "clone" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                  
                  <div>
                    <span className="text-stone-400 font-bold select-none">$</span> cd obscura
                  </div>

                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-stone-400 font-bold select-none">$</span> cp .env.example .env.local
                    </div>
                    <button
                      onClick={() => handleCopy("cp .env.example .env.local", "cp")}
                      className="text-stone-400 hover:text-stone-900 transition-colors cursor-pointer p-2 -mr-2 -mt-1.5"
                      title="Copy command"
                    >
                      {copiedText === "cp" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  <div className="text-stone-400 text-[10.5px] leading-relaxed select-none">
                    # Add your Supabase credentials
                  </div>

                  <div>
                    <span className="text-stone-400 font-bold select-none">$</span> npm install && npm run dev
                  </div>

                  <div className="flex items-center gap-2 text-emerald-700 font-bold pt-2 text-[10.5px] uppercase tracking-wider">
                    <Check className="h-3.5 w-3.5 text-emerald-600" /> Running on http://localhost:3000
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ────────────────── FINAL CTA BANNER ────────────────── */}
      <section className="relative py-20 md:py-24">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-lg bg-white border border-stone-200 py-16 px-6 sm:p-20 text-center">
              <div className="relative z-10 max-w-xl mx-auto space-y-6">
                <h2 className="font-heading text-3xl sm:text-4xl font-normal leading-tight text-codex-text">
                  Your ideas deserve <br className="hidden sm:inline" />
                  <span className="italic text-codex-gold">a private home.</span>
                </h2>
                <p className="font-sans text-xs sm:text-sm text-codex-muted leading-relaxed max-w-md mx-auto">
                  No tracking. No ads. No server-side access to your content. Free, open source, and encrypted by default.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                  <Link
                    href="/auth"
                    className="group flex items-center justify-center gap-2 rounded btn-codex-gold px-8 py-3.5 text-xs uppercase tracking-wider w-full sm:w-auto"
                  >
                    Start writing for free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href="https://github.com/thepushkaraj/obscura"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded btn-codex-outline px-6 py-3.5 text-xs uppercase tracking-wider w-full sm:w-auto"
                  >
                    <Github className="h-4.5 w-4.5" />
                    Star on GitHub
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
