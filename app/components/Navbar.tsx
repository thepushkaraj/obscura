import Link from "next/link";
import { Lock, Github } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-stone-200/60 bg-[#fafaf9]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-7 w-7 items-center justify-center rounded border border-stone-200 bg-white">
            <Lock className="h-3.5 w-3.5 text-codex-gold" />
          </div>
          <span className="font-heading text-lg font-normal tracking-tight text-codex-text leading-none">
            Obscura
          </span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="https://github.com/thepushkaraj/obscura"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-codex-muted hover:text-codex-text transition-colors"
          >
            <Github className="h-4 w-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <Link
            href="/auth"
            className="rounded btn-codex-gold px-4 sm:px-5 py-1.5 sm:py-2 text-[11px] uppercase tracking-wider font-semibold"
          >
            Sign in
          </Link>
        </div>
      </div>
    </nav>
  );
}
