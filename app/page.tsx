import { Github, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#08080a] text-white selection:bg-amber-500/20 selection:text-amber-200">
      {/* Subtle grain overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.015]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
      }} />

      {/* Nav */}
      <nav className="relative z-10 max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <span className="text-lg font-medium tracking-tight">Obscura</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#how-it-works" className="text-sm text-zinc-400 hover:text-white transition-colors hidden sm:block">
            How it works
          </a>
          <a 
            href="https://github.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-32 md:pt-32 md:pb-40">
        <div className="max-w-3xl">
          <p className="text-amber-400 text-sm font-medium tracking-wide uppercase mb-6">
            End-to-end encrypted notes
          </p>
          
          <h1 className="text-[2.75rem] md:text-6xl lg:text-7xl font-semibold leading-[1.08] tracking-tight mb-8">
            Notes that only
            <br />
            <span className="text-zinc-500">you can read.</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-xl mb-12">
            Obscura encrypts everything in your browser before it ever touches a server. 
            Self-host it, own your data, and keep your thoughts genuinely private.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4">
            <a 
              href="#get-started"
              className="group inline-flex items-center gap-3 px-6 py-3.5 bg-white text-black font-medium rounded-full hover:bg-zinc-200 transition-colors"
            >
              Deploy your own
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a 
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-zinc-400 hover:text-white transition-colors font-medium"
            >
              See how it works
            </a>
          </div>
        </div>

        {/* Visual element - asymmetric positioned */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block">
          <div className="relative w-80">
            {/* Encrypted block representation */}
            <div className="space-y-3">
              <div className="ml-8 p-4 rounded-xl bg-zinc-900/80 border border-zinc-800/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs text-zinc-500 font-mono">encrypted</span>
                </div>
                <p className="font-mono text-xs text-zinc-600 break-all leading-relaxed">
                  aGVsbG8gd29ybGQh<br/>
                  Kj8mXiUkIyFAXls=<br/>
                  YWJjZGVmZ2hpams=
                </p>
              </div>
              
              <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-xs text-zinc-500 font-mono">your browser</span>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Meeting notes from today&apos;s call with the team...
                </p>
              </div>
              
              <div className="ml-12 p-4 rounded-xl bg-zinc-900/80 border border-zinc-800/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-zinc-600" />
                  <span className="text-xs text-zinc-500 font-mono">server sees</span>
                </div>
                <p className="font-mono text-xs text-zinc-700 break-all leading-relaxed">
                  ••••••••••••••••<br/>
                  ••••••••••••••••
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="relative z-10 border-y border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div>
              <p className="text-2xl md:text-3xl font-semibold text-white mb-1">AES-256</p>
              <p className="text-sm text-zinc-500">Military-grade encryption</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-semibold text-white mb-1">Zero</p>
              <p className="text-sm text-zinc-500">Server-side knowledge</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-semibold text-white mb-1">100%</p>
              <p className="text-sm text-zinc-500">Client-side encryption</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-semibold text-white mb-1">Open</p>
              <p className="text-sm text-zinc-500">Source & auditable</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-xl mb-16">
          <p className="text-amber-400 text-sm font-medium tracking-wide uppercase mb-4">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            Privacy through math,<br />not promises.
          </h2>
          <p className="text-zinc-400 leading-relaxed">
            Most apps ask you to trust them. Obscura makes trust unnecessary—your data 
            is encrypted before it ever leaves your device.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          <div className="group">
            <div className="text-5xl font-light text-zinc-800 mb-6 group-hover:text-zinc-700 transition-colors">01</div>
            <h3 className="text-lg font-medium mb-3">Your password stays local</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              When you enter your password, it&apos;s used to derive a cryptographic key 
              using Argon2. This key never leaves your browser—ever.
            </p>
          </div>

          <div className="group">
            <div className="text-5xl font-light text-zinc-800 mb-6 group-hover:text-zinc-700 transition-colors">02</div>
            <h3 className="text-lg font-medium mb-3">Encrypt before sending</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Every note is encrypted with AES-256-GCM in your browser before being 
              sent to the server. The server only ever sees ciphertext.
            </p>
          </div>

          <div className="group">
            <div className="text-5xl font-light text-zinc-800 mb-6 group-hover:text-zinc-700 transition-colors">03</div>
            <h3 className="text-lg font-medium mb-3">Decrypt on your terms</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              When you access your notes, encrypted data is fetched and decrypted 
              locally. No one else—not even us—can read them.
            </p>
          </div>
        </div>
      </section>

      {/* Features - editorial layout */}
      <section className="relative z-10 border-t border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <p className="text-amber-400 text-sm font-medium tracking-wide uppercase mb-4">
                Built different
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
                What makes Obscura<br />actually private
              </h2>
              <p className="text-zinc-400 leading-relaxed mb-8">
                We didn&apos;t just add encryption as a feature. We built the entire 
                architecture around the principle that the server should never 
                have access to your data.
              </p>
              
              <div className="flex items-center gap-4 text-sm">
                <span className="px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">Zero-knowledge</span>
                <span className="px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">Self-hostable</span>
                <span className="px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">Block editor</span>
              </div>
            </div>

            <div className="space-y-8">
              <div className="group p-6 -mx-6 hover:bg-zinc-900/50 rounded-2xl transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">True zero-knowledge</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      The server never sees your unencrypted notes. Database admins, hackers, 
                      or anyone with server access only sees meaningless encrypted blobs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group p-6 -mx-6 hover:bg-zinc-900/50 rounded-2xl transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Run it yourself</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Self-host Obscura on your own server in minutes. You control the infrastructure, 
                      and even then, you can&apos;t read other users&apos; notes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group p-6 -mx-6 hover:bg-zinc-900/50 rounded-2xl transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">No recovery, by design</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Lose your password and your data is gone forever. This isn&apos;t a flaw—it&apos;s proof 
                      that the system actually works.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="get-started" className="relative z-10 border-t border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
              Ready to own your notes?
            </h2>
            <p className="text-zinc-400 mb-10">
              Clone the repo, run docker-compose, and you&apos;re done.<br className="hidden sm:block" />
              Your private notes server in under a minute.
            </p>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-10 text-left">
              <div className="font-mono text-sm space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-zinc-600 select-none">$</span>
                  <span className="text-zinc-300">git clone https://github.com/obscura/obscura</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-600 select-none">$</span>
                  <span className="text-zinc-300">cd obscura && docker-compose up -d</span>
                </div>
                <div className="flex items-center gap-3 text-emerald-500">
                  <span className="text-zinc-600 select-none">→</span>
                  <span>Running on localhost:3000</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-white text-black font-medium rounded-full hover:bg-zinc-200 transition-colors"
              >
                <Github className="w-4 h-4" />
                View on GitHub
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a 
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-zinc-400 hover:text-white transition-colors font-medium"
              >
                Read documentation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <span className="text-sm font-medium">Obscura</span>
            </div>
            
            <p className="text-zinc-600 text-sm">
              Privacy enforced by cryptography.
            </p>

            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-600 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
