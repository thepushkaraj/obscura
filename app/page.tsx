import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Hero } from "./components/landing/Hero";
import { SpecStrip } from "./components/landing/SpecStrip";
import { Problem } from "./components/landing/Problem";
import { HowItWorks } from "./components/landing/HowItWorks";
import { CodeProof } from "./components/landing/CodeProof";
import { SelfHost } from "./components/landing/SelfHost";
import { FinalCTA } from "./components/landing/FinalCTA";

const heading = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading-cg",
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-jb",
  weight: ["400", "500", "600"],
});

export default function Home() {
  return (
    <div
      className={`${heading.variable} ${body.variable} ${mono.variable} min-h-screen bg-codex-bg font-sans text-codex-text antialiased`}
    >
      <Navbar />
      <main>
        <Hero />
        <SpecStrip />
        <Problem />
        <HowItWorks />
        <CodeProof />
        <SelfHost />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
