'use client';

import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase, UserProfile } from './supabase';
import {
  generateEncryptionKeysForSignup,
  decryptMasterKeyOnLogin,
  importMasterKey,
} from './crypto';

type AuthStage =
  | 'loading'           // Initial load
  | 'unauthenticated'   // No session
  | 'needs_setup'       // Authenticated via Google but no encryption keys yet
  | 'needs_unlock'      // Authenticated, has encryption keys, needs password to decrypt
  | 'ready';            // Fully authenticated with master key in memory

interface AuthContextType {
  user: User | null;
  session: Session | null;
  masterKey: CryptoKey | null;
  isLoading: boolean;
  stage: AuthStage;
  signInWithGoogle: () => Promise<{ error: AuthError | Error | null }>;
  setupEncryption: (password: string) => Promise<{ error: Error | null }>;
  unlockVault: (password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [masterKey, setMasterKey] = useState<CryptoKey | null>(null);
  const [stage, setStage] = useState<AuthStage>('loading');
  
  const stageRef = useRef<AuthStage>('loading');
  const syncStage = useCallback((next: AuthStage) => {
    stageRef.current = next;
    setStage(next);
  }, []);

  // Check if user has an encryption profile
  const checkEncryptionProfile = useCallback(async (userId: string): Promise<boolean> => {
    const { data, error } = await supabase
      .from('users_profile')
      .select('id')
      .eq('id', userId)
      .single();

    if (error || !data) {
      return false;
    }
    return true;
  }, []);

  // Initialize auth state
  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        const hasProfile = await checkEncryptionProfile(session.user.id);
        syncStage(hasProfile ? 'needs_unlock' : 'needs_setup');
      } else {
        syncStage('unauthenticated');
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);

        if (event === 'SIGNED_OUT') {
          setMasterKey(null);
          syncStage('unauthenticated');
        } else if (event === 'SIGNED_IN' && session?.user) {
          if (stageRef.current === 'ready') return;
          checkEncryptionProfile(session.user.id).then((hasProfile) => {
            syncStage(hasProfile ? 'needs_unlock' : 'needs_setup');
          }).catch((err) => {
            console.error('Failed to check encryption profile:', err);
            syncStage('unauthenticated');
          });
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [checkEncryptionProfile, syncStage]);

  /**
   * Sign in with Google OAuth
   * After redirect, user will need to enter encryption password
   */
  const signInWithGoogle = useCallback(async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        return { error };
      }

      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  }, []);

  /**
   * Set up encryption for first-time users
   * Creates encryption keys from the provided password
   */
  const setupEncryption = useCallback(async (password: string) => {
    try {
      if (!user) {
        return { error: new Error('No authenticated user') };
      }

      const { encryptedMasterKey, salt, masterKeyBytes } =
        await generateEncryptionKeysForSignup(password);

      const { error: profileError } = await supabase
        .from('users_profile')
        .insert({
          id: user.id,
          encrypted_master_key: encryptedMasterKey,
          salt: salt,
        });

      if (profileError) {
        console.error('Profile creation error:', profileError);
        return { error: new Error(`Failed to create encryption profile: ${profileError.message}`) };
      }

      const importedKey = await importMasterKey(masterKeyBytes);
      masterKeyBytes.fill(0); // Zero out raw key material from memory
      setMasterKey(importedKey);
      syncStage('ready');

      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  }, [user, syncStage]);

  /**
   * Unlock vault with encryption password
   * Decrypts the master key for returning users
   */
  const unlockVault = useCallback(async (password: string) => {
    try {
      if (!user) {
        return { error: new Error('No authenticated user') };
      }

      const { data: profile, error: profileError } = await supabase
        .from('users_profile')
        .select('encrypted_master_key, salt')
        .eq('id', user.id)
        .single();

      if (profileError || !profile) {
        return { error: new Error('Failed to fetch encryption keys') };
      }

      const userProfile = profile as UserProfile;

      try {
        const masterKeyBytes = await decryptMasterKeyOnLogin(
          password,
          userProfile.encrypted_master_key,
          userProfile.salt
        );

        const importedKey = await importMasterKey(masterKeyBytes);
        masterKeyBytes.fill(0);
        setMasterKey(importedKey);
        syncStage('ready');
      } catch {
        return { error: new Error('Incorrect encryption password') };
      }

      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  }, [user, syncStage]);

  /**
   * Sign out and clear master key from memory
   */
  const signOut = useCallback(async () => {
    setMasterKey(null);
    syncStage('unauthenticated');
    await supabase.auth.signOut();
  }, [syncStage]);

  const value: AuthContextType = {
    user,
    session,
    masterKey,
    isLoading: stage === 'loading',
    stage,
    signInWithGoogle,
    setupEncryption,
    unlockVault,
    signOut,
    isAuthenticated: !!user && !!masterKey && stage === 'ready',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
