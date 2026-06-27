'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import AuthForm from '../components/AuthForm';
import Link from 'next/link';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { Sora, Manrope } from 'next/font/google';

const heading = Sora({
  subsets: ['latin'],
  variable: '--font-auth-heading',
  weight: ['600', '700', '800'],
});

const body = Manrope({
  subsets: ['latin'],
  variable: '--font-auth-body',
  weight: ['400', '500', '600'],
});

export default function AuthPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  if (isLoading) {
    return (
      <div
        className={`${heading.variable} ${body.variable} min-h-screen flex items-center justify-center bg-[#f4f1e9]`}
      >
        <div className="h-10 w-10 rounded-full border-2 border-stone-300 border-t-stone-900 animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    return null; // Will redirect to dashboard
  }

  return (
    <div
      className={`${heading.variable} ${body.variable} relative min-h-screen overflow-hidden bg-[#f4f1e9] text-stone-900`}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[12%] top-[-10%] h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute right-[5%] top-[18%] h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />
      </div>

      <header className="relative mx-auto w-full max-w-6xl px-6 pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-stone-300/70 bg-white/80 px-4 py-2 text-sm font-semibold text-stone-700 backdrop-blur transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </header>

      <main className="relative mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-6xl gap-8 px-6 pb-10 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <section className="hidden rounded-3xl border border-stone-200/70 bg-white/75 p-10 shadow-[0_20px_80px_-45px_rgba(28,25,23,0.45)] backdrop-blur lg:block">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-100/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-amber-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            Zero-knowledge access
          </div>
          <h1 className="mt-6 font-[var(--font-auth-heading)] text-5xl font-extrabold leading-[1.02] tracking-tight text-stone-900">
            Your private thinking space.
          </h1>
          <p className="mt-4 max-w-lg font-[var(--font-auth-body)] text-base leading-relaxed text-stone-600">
            Sign in to open your encrypted vault. Notes are protected in your
            browser before they ever sync.
          </p>

          <div className="mt-8 space-y-4 rounded-2xl border border-stone-200/80 bg-stone-900 px-6 py-5 text-stone-100">
            <div className="flex items-start gap-3">
              <div className="mt-1 rounded-lg bg-amber-200/20 p-2">
                <Lock className="h-4 w-4 text-amber-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">Encryption by default</p>
                <p className="mt-1 text-sm text-stone-300">
                  AES-256-GCM and PBKDF2 run client-side.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1 rounded-lg bg-emerald-200/20 p-2">
                <ShieldCheck className="h-4 w-4 text-emerald-200" />
              </div>
              <div>
                <p className="text-sm font-semibold">No server visibility</p>
                <p className="mt-1 text-sm text-stone-300">
                  Servers only store ciphertext, never plain note content.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-stone-200/70 bg-white/75 p-3 shadow-[0_20px_80px_-45px_rgba(28,25,23,0.45)] backdrop-blur sm:p-4">
          <AuthForm onSuccess={() => router.push('/dashboard')} />
        </section>
      </main>
    </div>
  );
}
