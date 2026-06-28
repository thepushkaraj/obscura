"use client";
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

export default function TermsAndConditions() {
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
            Terms & Conditions
          </h1>
          <p className="font-mono text-[11px] text-codex-muted uppercase tracking-widest">
            Last updated: June 7, 2026 · Obscura Security Model v1.0
          </p>
        </div>

        <blockquote className="border-l-2 border-amber-600 pl-6 my-12 italic text-amber-800/90 font-sans max-w-3xl">
          <strong>Crucial Notice on Password Recovery:</strong> Obscura runs a zero-knowledge database. Because we never transmit or store your plaintext encryption password or master key, we cannot recover your account or retrieve your data if you forget your password. If you lose your password, your notes are cryptographically locked forever. We have no mechanism to unlock them.
        </blockquote>

        {/* Terms Sections */}
        <div className="space-y-12 text-[15px] leading-relaxed text-codex-muted font-sans">
          
          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the Obscura service (&quot;Obscura&quot;, &quot;the Service&quot;), you agree to be bound by these Terms &amp; Conditions. If you do not agree to all of these terms, do not access or use the Service.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              2. Description of Service
            </h2>
            <p>
              Obscura is an open-source, web-based, block-style notes application that prioritizes zero-knowledge end-to-end encryption. The Service allows users to write notes that are encrypted in the user&apos;s browser using the Web Crypto API before syncing to database storage.
            </p>
            <p>
              We reserve the right to suspend, discontinue, or permanently shut down the Service at any time without prior notice.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              3. User Account Security & Password Obligation
            </h2>
            <p>
              To use Obscura, you must log in via Google OAuth and set an encryption password.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                You are responsible for maintaining the confidentiality and strength of your encryption password.
              </li>
              <li>
                You acknowledge and agree that the encryption password is never transmitted to our servers and is only used locally to derive the encryption key.
              </li>
              <li>
                <strong>Loss of Password:</strong> You bear sole responsibility for remembering your password. We have no facility to reset or recover your encryption password or retrieve your notes.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              4. Open Source & Self-Hosting License
            </h2>
            <p>
              Obscura&apos;s source code is licensed under the MIT License. You are free to view, clone, modify, and self-host the application on your own servers.
            </p>
            <p>
              For self-hosted instances of Obscura:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                You are solely responsible for configuring, maintaining, securing, and backing up your self-hosted infrastructure.
              </li>
              <li>
                The developers of the main Obscura project assume no responsibility or liability for any data loss, security breaches, or damage arising from self-hosted versions of the application.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              5. Acceptable Use
            </h2>
            <p>
              You agree not to use the Service to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Engage in any activity that violates applicable local, state, national, or international law.
              </li>
              <li>
                Attempt to bypass security filters, conduct denial-of-service attacks, or compromise the database infrastructure.
              </li>
              <li>
                Store or transmit material that violates intellectual property rights or contains malicious computer code (such as malware, worms, or trojans).
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              6. Disclaimer of Warranties
            </h2>
            <p className="italic font-medium">
              THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE,&quot; WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
            </p>
            <p>
              We do not warrant that the Service will be uninterrupted, error-free, secure, or free of data loss. Encryption guarantees are dependent on the Web Crypto API implementation in your web browser and the strength of your encryption password.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              7. Limitation of Liability
            </h2>
            <p className="italic font-medium">
              IN NO EVENT SHALL THE DEVELOPERS, MAINTAINERS, OR CONTRIBUTORS OF OBSCURA BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SERVICE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-normal text-codex-text">
              8. Modifications to Terms
            </h2>
            <p>
              We reserve the right to modify these Terms at any time. When we make updates, we will post the revised terms here and update the &quot;Last updated&quot; date. Continued use of the Service after modifications constitutes your acceptance of the updated terms.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
