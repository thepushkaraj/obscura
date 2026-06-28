'use client';

import { useState } from 'react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';

interface AuthFormProps {
  onSuccess?: () => void;
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function AuthForm({ onSuccess }: AuthFormProps) {
  const [encryptionPassword, setEncryptionPassword] = useState('');
  const [confirmEncryptionPassword, setConfirmEncryptionPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const { signInWithGoogle, setupEncryption, unlockVault, stage } = useAuth();

  // Handle Google Sign-In
  const handleGoogleSignIn = async () => {
    setError(null);
    setGoogleLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      setError(error.message);
      setGoogleLoading(false);
    }
  };

  // Handle encryption password setup (first-time users)
  const handleSetupEncryption = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
 
    try {
      if (encryptionPassword.length < 8) {
        setError('Password must be at least 8 characters');
        setIsSubmitting(false);
        return;
      }

      if (encryptionPassword !== confirmEncryptionPassword) {
        setError('Passwords do not match');
        setIsSubmitting(false);
        return;
      }

      const { error } = await setupEncryption(encryptionPassword);
      if (error) {
        setError(error.message);
      } else {
        onSuccess?.();
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle vault unlock (returning users)
  const handleUnlockVault = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const { error } = await unlockVault(encryptionPassword);
      if (error) {
        setError(error.message);
      } else {
        onSuccess?.();
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Step 2a: Create Encryption Password (first-time) ──
  if (stage === 'needs_setup') {
    return (
      <div className="w-full rounded border border-stone-200 bg-white p-6 sm:p-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded border border-stone-200 bg-white shadow-sm text-codex-gold">
            <KeyRound className="h-5 w-5" />
          </div>
          <h1 className="font-heading text-2xl font-normal text-stone-900">
            Create Encryption Password
          </h1>
          <p className="mt-1.5 text-xs text-stone-500 font-sans">
            This password protects your notes: it&apos;s not your Google password.
          </p>
        </div>

        <form onSubmit={handleSetupEncryption} className="mt-6 space-y-4">
          <div className="rounded border border-stone-200 bg-stone-50/50 px-4 py-3">
            <div className="flex gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-stone-600" />
              <p className="text-xs text-stone-600 leading-relaxed font-sans">
                If you forget this password, your notes <strong>cannot be recovered</strong>.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="encryptionPassword" className="mb-1.5 block text-xs font-mono tracking-wider uppercase text-stone-500">
              Encryption Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                id="encryptionPassword"
                type={showPassword ? 'text' : 'password'}
                value={encryptionPassword}
                onChange={(e) => setEncryptionPassword(e.target.value)}
                placeholder="Min 8 characters"
                required
                minLength={8}
                className="w-full rounded border border-stone-200 bg-white px-3 py-2 pl-9 pr-12 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 outline-none transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirmEncryptionPassword" className="mb-1.5 block text-xs font-mono tracking-wider uppercase text-stone-500">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                id="confirmEncryptionPassword"
                type={showPassword ? 'text' : 'password'}
                value={confirmEncryptionPassword}
                onChange={(e) => setConfirmEncryptionPassword(e.target.value)}
                placeholder="Re-enter password"
                required
                minLength={8}
                className="w-full rounded border border-stone-200 bg-white px-3 py-2 pl-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 outline-none transition-all font-mono"
              />
            </div>
          </div>

          {error && (
            <div className="rounded border border-red-200 bg-red-50/50 px-4 py-3">
              <div className="flex gap-3">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <p className="text-xs text-red-800 font-sans">{error}</p>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded btn-codex-gold px-4 py-2.5 text-xs uppercase tracking-wider font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Setting up...
              </>
            ) : (
              <>
                <ShieldCheck className="h-3.5 w-3.5" />
                Create Vault
              </>
            )}
          </button>
        </form>
      </div>
    );
  }

  // ── Step 2b: Unlock Vault (returning user) ──
  if (stage === 'needs_unlock') {
    return (
      <div className="w-full rounded border border-stone-200 bg-white p-6 sm:p-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded border border-stone-200 bg-white shadow-sm text-codex-gold">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-heading text-2xl font-normal text-stone-900">
            Unlock Your Vault
          </h1>
          <p className="mt-1.5 text-xs text-stone-500 font-sans">
            Enter your encryption password to decrypt your notes
          </p>
        </div>

        <form onSubmit={handleUnlockVault} className="mt-6 space-y-4">
          <div>
            <label htmlFor="unlockPassword" className="mb-1.5 block text-xs font-mono tracking-wider uppercase text-stone-500">
              Encryption Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                id="unlockPassword"
                type={showPassword ? 'text' : 'password'}
                value={encryptionPassword}
                onChange={(e) => setEncryptionPassword(e.target.value)}
                placeholder="Enter password..."
                required
                autoFocus
                className="w-full rounded border border-stone-200 bg-white px-3 py-2 pl-9 pr-12 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 outline-none transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded border border-red-200 bg-red-50/50 px-4 py-3">
              <div className="flex gap-3">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <p className="text-xs text-red-800 font-sans">{error}</p>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded btn-codex-gold px-4 py-2.5 text-xs uppercase tracking-wider font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Decrypting...
              </>
            ) : (
              'Unlock'
            )}
          </button>

          <p className="text-center text-[10px] text-stone-400 font-sans">
            Your password never leaves your device
          </p>
        </form>
      </div>
    );
  }

  // ── Step 1: Google Sign-In ──
  return (
    <div className="w-full rounded border border-stone-200 bg-white p-6 sm:p-8">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded border border-stone-200 bg-white shadow-sm text-codex-gold">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="font-heading text-3xl font-normal text-stone-900">Obscura</h1>
        <p className="mt-1 text-xs text-stone-500 font-sans">
          Zero-knowledge encrypted notes
        </p>
      </div>

      <div className="mt-7">
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
          className="flex w-full items-center justify-center gap-3 rounded btn-codex-outline px-4 py-2.5 text-xs uppercase tracking-wider font-semibold disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {googleLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <GoogleIcon className="h-4 w-4" />
          )}
          Continue with Google
        </button>
      </div>

      {error && (
        <div className="mt-4 rounded border border-red-200 bg-red-50/50 px-4 py-3">
          <div className="flex gap-3">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <p className="text-xs text-red-800 font-sans">{error}</p>
          </div>
        </div>
      )}

      <p className="mt-5 text-center text-[10.5px] text-stone-400 font-sans leading-relaxed">
        By proceeding, you agree to our{" "}
        <Link href="/terms" className="underline hover:text-stone-600 transition-colors">
          Terms &amp; Conditions
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline hover:text-stone-600 transition-colors">
          Privacy Policy
        </Link>.
      </p>

      <div className="mt-6 flex items-center justify-center gap-4 text-[10.5px] text-stone-400 font-sans">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" />
          End-to-end encrypted
        </span>
        <span className="h-3 w-px bg-stone-200" />
        <span>AES-256-GCM</span>
      </div>
    </div>
  );
}
