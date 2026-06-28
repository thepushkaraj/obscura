import Link from "next/link";
import { Lock, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-stone-200/60 bg-[#faf8f5] py-12 relative z-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row text-[12px] text-codex-muted">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded border border-stone-200 bg-white shadow-sm">
            <Lock className="h-3.5 w-3.5 text-codex-gold" />
          </div>
          <span className="font-heading text-sm font-normal tracking-tight text-stone-800 leading-none">Obscura</span>
        </div>
        <span className="font-sans text-stone-400 text-center sm:text-left">
          Privacy enforced by cryptography.
        </span>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-semibold">
          <Link href="/privacy" className="hover:text-codex-text transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-codex-text transition-colors">
            Terms
          </Link>
          <a
            href="https://github.com/thepushkaraj/obscura"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-codex-text transition-colors"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
