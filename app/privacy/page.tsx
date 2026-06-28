"use client";
import { Check } from "lucide-react";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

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

export default function PrivacyPolicy() {
  return (
    <div
      className={`${heading.variable} ${body.variable} ${mono.variable} min-h-screen bg-codex-bg text-codex-text font-sans antialiased relative`}
    >
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute left-0 top-0 h-[300px] w-full bg-gradient-to-b from-stone-100/40 via-transparent to-transparent" />

      <Navbar />

      {/* Main Content Container */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="border-b border-stone-200 pb-10 mb-12">
          <h1 className="font-heading text-4xl md:text-5xl font-normal text-codex-text mb-4 leading-tight">
            Privacy Policy
          </h1>
          <p className="font-mono text-[11px] text-codex-muted uppercase tracking-widest">
            Last updated: June 7, 2026 · Obscura Security Model v1.0
          </p>
        </div>

        <p className="text-[17px] text-codex-muted leading-relaxed font-sans mb-12">
          Obscura is built on a zero-knowledge security architecture. Your password never leaves your device, and your notes are encrypted locally in your browser. Our servers only ever store encrypted ciphertext blobs. We cannot decrypt, view, or share your note data.
        </p>

        {/* Policy Sections */}
        <div className="space-y-12 text-[15px] leading-relaxed text-codex-muted font-sans">
          
          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              1. Information We Collect
            </h2>
            <p>
              Because our goal is to maximize user privacy, we minimize the data we collect to the minimum necessary to provide the service:
            </p>
            <ul className="space-y-3 pl-2">
              <li className="flex items-start gap-3">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100/80 border border-emerald-200 text-codex-emerald mt-0.5">
                  <Check className="h-3 w-3" />
                </div>
                <span>
                  <strong>Account Information:</strong> When you register using Google OAuth, we receive your email address, full name, and profile picture. This is used solely to identify your account and associate it with your encrypted database rows.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100/80 border border-emerald-200 text-codex-emerald mt-0.5">
                  <Check className="h-3 w-3" />
                </div>
                <span>
                  <strong>Cryptographic Master Key Salt:</strong> To perform local key derivation (PBKDF2), we generate a unique, cryptographically secure random salt for your account and store it in our database. This salt is public knowledge but is crucial for local password processing.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100/80 border border-emerald-200 text-codex-emerald mt-0.5">
                  <Check className="h-3 w-3" />
                </div>
                <span>
                  <strong>Encrypted Content:</strong> We store encrypted note payloads (ciphertext), initialization vectors (IVs), and your encrypted master key. None of these elements contain plaintext data.
                </span>
              </li>
            </ul>
            <p className="mt-4">
              While note contents remain encrypted, account metadata such as email address, authentication records, and database identifiers may be visible to infrastructure providers and project maintainers as required to operate the service.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              2. How Your Data is Secured (The Crypto Layer)
            </h2>
            <p>
              Traditional notes apps decrypt your notes on their servers to display them to you. Obscura does all heavy lifting inside your web browser:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Client Side (Browser):</strong> Your password derives an encryption key via PBKDF2 (600,000 iterations), which decrypts your master key directly in your browser&apos;s memory. Each note is encrypted with a fresh random IV using AES-256-GCM before it leaves your device.
              </li>
              <li>
                <strong>Server Side (Database):</strong> We authenticate your session using Google OAuth and store only the resulting encrypted ciphertext and key salts. Our servers have no access to the plaintext content of your notes or your master password.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              3. Limits of Cryptography &amp; No Guarantees
            </h2>
            <p>
              Although Obscura is designed around modern cryptographic practices, no software system can guarantee absolute security against all threats, vulnerabilities, or future cryptographic advances. Secure local storage of your master passphrase and proper device-level security are essential to protect your note data.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              4. Data Hosting &amp; Third Parties
            </h2>
            <p>
              Your data is hosted and managed using the following infrastructure:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Supabase:</strong> We utilize Supabase as our backend database and authentication provider. Supabase holds the encrypted records, authentication logs, and user profile information. Supabase operates under strict industry compliance and data privacy regulations.
              </li>
              <li>
                <strong>Google Identity Services:</strong> We use Google OAuth to securely sign you in. We do not receive or store your Google password.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              5. Cookies and Session Storage
            </h2>
            <p>
              We use standard session cookies and browser storage (such as LocalStorage and SessionStorage) to keep you logged in and support local cryptographic operations:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Auth Cookies:</strong> Managed by Supabase to handle user authentication state.
              </li>
              <li>
                <strong>Local Cache:</strong> Derived keys are intended to remain only in browser memory during active use and are not transmitted to our servers.
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              6. Auditability and Open Source
            </h2>
            <p>
              We believe that privacy should be verified, not trusted. The complete codebase of Obscura is open-source. Anyone can review the source files to verify that our cryptographic assertions are accurate, that the encryption key never leaves the client boundary, and that we do not deploy trackers or hidden analytics.
            </p>
            <p>
              You can review the repository at{" "}
              <a
                href="https://github.com/thepushkaraj/obscura"
                target="_blank"
                rel="noopener noreferrer"
                className="text-codex-gold hover:text-codex-gold-hover underline transition-colors"
              >
                github.com/thepushkaraj/obscura
              </a>.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              7. Your Rights and Data Deletion
            </h2>
            <p>
              You maintain full ownership and control of your notes. You may request account deletion at any time. We will delete active account data associated with your account. Residual copies may remain temporarily in backups or logs until those systems are rotated or expire.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              8. Contact Us
            </h2>
            <p>
              If you have any questions or security feedback regarding this Privacy Policy or our encryption practices, please open an issue on our GitHub repository or contact the project maintainers.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
