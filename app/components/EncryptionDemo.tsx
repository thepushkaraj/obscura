"use client";

import { useEffect, useRef, useState } from "react";
import { Lock, FileText, Sidebar } from "lucide-react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

const noteLines = [
  { type: "h1", text: "Project Northstar — Q3 Plan" },
  { type: "p", text: "" },
  { type: "p", text: "We're betting everything on the privacy angle." },
  { type: "p", text: "Competitors won't match our encryption model" },
  { type: "p", text: "because it requires giving up server-side access." },
  { type: "p", text: "" },
  { type: "h2", text: "Key decisions" },
  { type: "li", text: "Ship Argon2id key derivation by August" },
  { type: "li", text: "Kill the analytics pipeline entirely" },
  { type: "li", text: "Open-source the crypto layer first" },
];

function scramble(text: string): string {
  return text
    .split("")
    .map((ch) =>
      ch === " " ? " " : CHARS[Math.floor(Math.random() * CHARS.length)]
    )
    .join("");
}

export function EncryptionDemo() {
  const [phase, setPhase] = useState<"plain" | "encrypting" | "cipher">(
    "plain"
  );
  const [progress, setProgress] = useState(0);
  const [cipherLines, setCipherLines] = useState<string[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval>>(null);

  useEffect(() => {
    setCipherLines(noteLines.map((l) => scramble(l.text)));
  }, []);

  useEffect(() => {
    const cycle = () => {
      setPhase("plain");
      setProgress(0);
      setTimeout(() => {
        setPhase("encrypting");
        let frame = 0;
        timerRef.current = setInterval(() => {
          frame++;
          setProgress(frame / 15);
          if (frame >= 15) {
            if (timerRef.current) clearInterval(timerRef.current);
            setPhase("cipher");
            setProgress(1);
            setTimeout(cycle, 3000);
          }
        }, 40);
      }, 3500);
    };
    cycle();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const getDisplayText = (line: (typeof noteLines)[0], idx: number) => {
    if (phase === "plain") return line.text;
    if (phase === "cipher") return cipherLines[idx] || scramble(line.text);
    const chars = line.text.split("");
    return chars
      .map((ch, i) => {
        if (ch === " ") return " ";
        return i / chars.length < progress
          ? CHARS[Math.floor(Math.random() * CHARS.length)]
          : ch;
      })
      .join("");
  };

  const isEncrypted = phase === "cipher" || phase === "encrypting";

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl shadow-stone-900/[0.06]">
      {/* App chrome — looks like the real Obscura dashboard */}
      <div className="flex">
        {/* Fake sidebar */}
        <div className="hidden w-48 border-r border-stone-100 bg-stone-50/80 sm:block">
          <div className="flex items-center gap-2 border-b border-stone-100 px-4 py-3">
            <Lock className="h-3.5 w-3.5 text-stone-400" />
            <span className="text-xs font-semibold text-stone-700">
              Obscura
            </span>
          </div>
          <div className="p-2">
            <div className="rounded-lg bg-stone-100 px-3 py-2">
              <div className="flex items-center gap-2">
                <FileText className="h-3 w-3 text-stone-400" />
                <span className="text-[11px] font-medium text-stone-600">
                  Project Northstar
                </span>
              </div>
            </div>
            <div className="mt-1 px-3 py-2">
              <div className="flex items-center gap-2">
                <FileText className="h-3 w-3 text-stone-300" />
                <span className="text-[11px] text-stone-400">
                  Personal journal
                </span>
              </div>
            </div>
            <div className="px-3 py-2">
              <div className="flex items-center gap-2">
                <FileText className="h-3 w-3 text-stone-300" />
                <span className="text-[11px] text-stone-400">
                  API keys & secrets
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main editor area */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex items-center justify-between border-b border-stone-100 px-4 py-2">
            <div className="flex items-center gap-2 sm:hidden">
              <Sidebar className="h-3.5 w-3.5 text-stone-300" />
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <Lock className="h-3 w-3 text-stone-300" />
              <span className="text-[10px] font-medium text-stone-400">
                End-to-end encrypted
              </span>
            </div>
            <span className="text-[10px] text-stone-300">Saved</span>
          </div>

          {/* Note content — fixed height so it never shifts */}
          <div className="h-[240px] overflow-hidden px-6 py-5 sm:px-8 sm:py-6">
            <div className="space-y-0.5">
              {noteLines.map((line, i) => {
                const text = getDisplayText(line, i);
                if (line.text === "")
                  return <div key={i} className="h-4" />;

                const style = line.type === "h1"
                  ? "text-lg font-semibold text-stone-800"
                  : line.type === "h2"
                    ? "mt-1 text-sm font-medium text-stone-700"
                    : "text-sm text-stone-500";

                return (
                  <p key={i} className={`${style} leading-relaxed`}>
                    {line.type === "li" && "  •  "}
                    {text}
                    {!isEncrypted && i === 0 && line.type === "h1" && (
                      <span className="ml-0.5 inline-block h-5 w-[2px] bg-amber-500 motion-safe:animate-[typing-cursor_1s_ease-in-out_infinite]" />
                    )}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
