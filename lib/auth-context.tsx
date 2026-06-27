'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase, UserProfile } from './supabase';
import {
  generateEncryptionKeysForSignup,
  decryptMasterKeyOnLogin,
  importMasterKey,
} from './crypto';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  masterKey: CryptoKey | null;
  isLoading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: AuthError | Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | Error | null }>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [masterKey, setMasterKey] = useState<CryptoKey | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        // Clear master key on sign out
        if (event === 'SIGNED_OUT') {
          setMasterKey(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  /**
   * Sign up with email and password
   * Generates encryption keys and stores encrypted master key
   */
  const signUp = useCallback(async (email: string, password: string) => {
    try {
      setIsLoading(true);

      // Sign up with Supabase Auth first
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        console.error('Supabase signup error:', error);
        return { error };
      }

      if (!data.user) {
        return { error: new Error('Failed to create user') };
      }

      console.log('User created:', data.user.id);

      // Generate encryption keys client-side
      const { encryptedMasterKey, salt, masterKeyBytes } = 
        await generateEncryptionKeysForSignup(password);

      console.log('Encryption keys generated, storing profile...');

      // Store encrypted master key in users_profile using RPC function
      // This bypasses RLS issues during signup
      const { error: profileError } = await supabase.rpc('create_user_profile', {
        user_id: data.user.id,
        encrypted_key: encryptedMasterKey,
        user_salt: salt,
      });

      if (profileError) {
        console.error('Profile creation error:', profileError);
        // Attempt to clean up auth user if profile creation fails
        await supabase.auth.signOut();
        return { error: new Error(`Failed to create profile: ${profileError.message}. Please contact support.`) };
      }

      console.log('Profile created successfully');

      // Import master key for immediate use
      const importedKey = await importMasterKey(masterKeyBytes);
      setMasterKey(importedKey);

      return { error: null };
    } catch (err) {
      return { error: err as Error };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Sign in with email and password
   * Decrypts master key and stores in memory
   */
  const signIn = useCallback(async (email: string, password: string) => {
    try {
      setIsLoading(true);

      // Sign in with Supabase Auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('Supabase auth error:', error);
        return { error };
      }

      if (!data.user) {
        return { error: new Error('Failed to sign in') };
      }

      console.log('User authenticated:', data.user.id);

      // Fetch user profile with encryption metadata
      const { data: profile, error: profileError } = await supabase
        .from('users_profile')
        .select('encrypted_master_key, salt')
        .eq('id', data.user.id)
        .single();

      if (profileError) {
        console.error('Profile fetch error:', profileError);
        await supabase.auth.signOut();
        return { error: new Error(`Failed to fetch encryption keys: ${profileError.message}`) };
      }

      if (!profile) {
        console.error('No profile found for user');
        await supabase.auth.signOut();
        return { error: new Error('No encryption profile found. Please sign up again.') };
      }

      const userProfile = profile as UserProfile;
      console.log('Profile found, decrypting master key...');

      // Decrypt master key client-side
      try {
        const masterKeyBytes = await decryptMasterKeyOnLogin(
          password,
          userProfile.encrypted_master_key,
          userProfile.salt
        );

        // Import master key for use
        const importedKey = await importMasterKey(masterKeyBytes);
        setMasterKey(importedKey);
        console.log('Master key decrypted and imported successfully');
      } catch (decryptError) {
        console.error('Decryption error:', decryptError);
        await supabase.auth.signOut();
        return { error: new Error('Failed to decrypt master key. Invalid password?') };
      }

      return { error: null };
    } catch (err) {
      console.error('Sign in error:', err);
      return { error: err as Error };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Sign out and clear master key from memory
   */
  const signOut = useCallback(async () => {
    setMasterKey(null);
    await supabase.auth.signOut();
  }, []);

  const value: AuthContextType = {
    user,
    session,
    masterKey,
    isLoading,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!user && !!masterKey,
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
