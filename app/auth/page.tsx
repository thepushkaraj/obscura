'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import AuthForm from '../components/AuthForm';
import Link from 'next/link';
import { ArrowLeft, LogOut } from 'lucide-react';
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
  const { isAuthenticated, isLoading, stage, signOut } = useAuth();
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
    return null;
  }

  const showBackLink = stage === 'unauthenticated';

  return (
    <div
      className={`${heading.variable} ${body.variable} relative min-h-screen overflow-hidden bg-[#f4f1e9] text-stone-900`}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[12%] top-[-10%] h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute right-[5%] top-[18%] h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />
      </div>

      {showBackLink && (
        <header className="relative mx-auto w-full max-w-6xl px-6 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-stone-300/70 bg-white/80 px-4 py-2 text-sm font-semibold text-stone-700 backdrop-blur transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </header>
      )}

      {!showBackLink && (stage === 'needs_setup' || stage === 'needs_unlock') && (
        <header className="relative mx-auto w-full max-w-6xl px-6 pt-6 flex justify-end">
          <button
            onClick={() => signOut()}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300/70 bg-white/80 px-4 py-2 text-sm font-semibold text-stone-700 backdrop-blur transition-colors hover:bg-white"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </header>
      )}

      <main className="relative mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-lg items-center justify-center px-6 pb-10 pt-8">
        <AuthForm onSuccess={() => router.push('/dashboard')} />
      </main>
    </div>
  );
}
