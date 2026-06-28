# Obscura

A zero-knowledge, end-to-end encrypted notes app. Your encryption password never leaves your device — the server stores only ciphertext.

**Stack:** Next.js 16 · React 19 · Supabase · Tailwind CSS v4 · Web Crypto API

## How encryption works

1. You sign in with Google, then enter a separate **encryption password**
2. PBKDF2 (600,000 iterations, SHA-256) derives a key from that password
3. That key decrypts your **master key**, which is stored encrypted in the database
4. The master key (AES-256-GCM) encrypts and decrypts each note entirely in the browser
5. Only ciphertext ever reaches the server — even with full database access, notes are unreadable without your password

## Setup

### Prerequisites

- Node.js 20+
- A [Supabase](https://supabase.com) project (free tier works)
- Google OAuth credentials configured in your Supabase project

### 1. Clone and install

```bash
git clone https://github.com/thepushkaraj/obscura
cd obscura
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

### 3. Set up the database

Run `supabase/schema.sql` in your Supabase SQL Editor. This creates:

- `users_profile` — stores per-user encrypted master keys and salts
- `notes` — stores encrypted note content only
- Row Level Security policies so users can only access their own rows

### 4. Enable Google OAuth

In your Supabase dashboard: **Authentication → Providers → Google**. Add your Google OAuth credentials and set the redirect URL to:

```
https://your-domain.com/auth/callback
```

### 5. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  page.tsx               # Landing page
  layout.tsx             # Root layout, AuthProvider
  auth/
    page.tsx             # Auth flow (Google sign-in + vault setup/unlock)
    callback/route.ts    # OAuth callback handler
  components/
    AuthForm.tsx         # Multi-step auth form
    Editor.tsx           # EditorJS wrapper
    EncryptionDemo.tsx   # Animated encryption demo (landing page)
    Reveal.tsx           # Scroll-triggered reveal animation
  dashboard/
    page.tsx             # Main notes dashboard
lib/
  crypto.ts              # Web Crypto API — PBKDF2, AES-256-GCM, key management
  notes.ts               # Note CRUD — encrypts/decrypts client-side
  auth-context.tsx       # Auth state, vault unlock/setup logic
  supabase.ts            # Supabase client
supabase/
  schema.sql             # Database schema and RLS policies
proxy.ts                 # Next.js proxy (CSP + security headers on every request)
```

## Security model

| What | How |
|---|---|
| Note encryption | AES-256-GCM with a fresh random IV per note |
| Key derivation | PBKDF2 / SHA-256, 600,000 iterations |
| Master key storage | Held only as a non-extractable `CryptoKey` in the Web Crypto API |
| Database | Stores only ciphertext; no plaintext ever transmitted |
| Row-level security | Supabase RLS ensures users can only read/write their own rows |
| Transport | CSP, HSTS, X-Frame-Options, and other headers via `proxy.ts` |

## Contributing

1. Fork the repo
2. Create a branch: `git checkout -b my-feature`
3. Commit your changes: `git commit -m 'add my feature'`
4. Push: `git push origin my-feature`
5. Open a Pull Request

## License

MIT
