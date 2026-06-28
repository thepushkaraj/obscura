'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import AuthForm from '../components/AuthForm';
import Link from 'next/link';
import { ArrowLeft, LogOut } from 'lucide-react';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';

const heading = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-auth-heading',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const body = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-auth-body',
  weight: ['300', '400', '500', '600', '700', '800'],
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
        className={`${heading.variable} ${body.variable} min-h-screen flex items-center justify-center bg-codex-bg`}
      >
        <div className="h-10 w-10 rounded-full border-2 border-stone-200 border-t-stone-900 animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  const showBackLink = stage === 'unauthenticated';

  return (
    <div
      className={`${heading.variable} ${body.variable} relative min-h-screen bg-codex-bg text-codex-text font-sans antialiased`}
    >
      {showBackLink && (
        <header className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded border border-stone-200 bg-white px-4 py-2 text-xs uppercase tracking-wider font-semibold text-codex-text hover:bg-stone-50 transition-colors shadow-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        </header>
      )}

      {!showBackLink && (stage === 'needs_setup' || stage === 'needs_unlock') && (
        <header className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 pt-6 flex justify-end">
          <button
            onClick={() => signOut()}
            className="inline-flex items-center gap-2 rounded border border-stone-200 bg-white px-4 py-2 text-xs uppercase tracking-wider font-semibold text-codex-text hover:bg-stone-50 transition-colors shadow-sm"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </header>
      )}

      <main className="relative mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-lg items-center justify-center px-4 sm:px-6 pb-12 pt-8">
        <AuthForm onSuccess={() => router.push('/dashboard')} />
      </main>
    </div>
  );
}
