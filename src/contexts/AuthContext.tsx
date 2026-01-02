/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

export interface Profile {
  id: string;
  role: 'client' | 'talent' | 'production_house' | 'location_provider' | 'admin';
  full_name: string;
  phone: string | null;
  city: string | null;
  bio: string | null;
  avatar_url: string | null;
  is_verified?: boolean;
  streak_count?: number;
  last_activity_date?: string | null;
  onboarding_completed?: boolean;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string, role: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  resendVerificationEmail: (email: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      (() => {
        setUser(session?.user ?? null);
        if (session?.user) {
          fetchProfile(session.user);
        } else {
          setProfile(null);
          setLoading(false);
        }
      })();
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (currentUser: User) => {
    try {
      const { data: fetchedData, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .maybeSingle();

      if (error) throw error;

      let data = fetchedData;

      if (!data) {
        // Check if we have a pending role/name from the signup flow
        const pendingRole = localStorage.getItem('pending_role');
        const pendingFullName = localStorage.getItem('pending_full_name');

        const newProfile = {
          id: currentUser.id,
          full_name: pendingFullName || currentUser.user_metadata.full_name || currentUser.user_metadata.name || currentUser.email?.split('@')[0] || 'New User',
          avatar_url: currentUser.user_metadata.avatar_url || currentUser.user_metadata.picture,
          role: (pendingRole as Profile['role']) || 'client'
        };

        // Clean up
        localStorage.removeItem('pending_role');
        localStorage.removeItem('pending_full_name');

        const { error: insertError } = await supabase
          .from('profiles')
          .insert(newProfile);

        if (insertError) throw insertError;

        // Use the new profile data
        data = {
          ...newProfile,
          phone: null,
          city: null,
          bio: null,
          onboarding_completed: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        } as Profile;
      }

      setProfile(data);
    } catch (error) {
      logger.error('Error fetching/creating profile:', error, 'AuthContext');
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, fullName: string, role: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role
        }
      }
    });
    if (error) throw error;

    if (data.user) {
      // Try to create profile immediately, but don't fail if it's blocked by RLS
      // (our fetchProfile will handle it later if it fails now)
      try {
        await supabase.from('profiles').insert({
          id: data.user.id,
          full_name: fullName,
          role: role as Profile['role'],
        });
      } catch (err) {
        logger.warn('Initial profile creation failed (likely pending verification):', err, 'AuthContext');
      }
    }
  };

  const signIn = async (email: string, password: string) => {
    // DEV BYPASS: Allow specific dev emails to bypass Supabase auth ONLY in development
    if (import.meta.env.DEV) {
      if (email === 'admin@sungat.com' && password === 'demo123456') {
        const mockUser = {
          id: 'dev-admin-id',
          email: 'admin@sungat.com',
          aud: 'authenticated',
          role: 'authenticated',
          created_at: new Date().toISOString(),
          user_metadata: { full_name: 'Dev Admin' },
          app_metadata: { provider: 'email' }
        } as unknown as User;

        const mockProfile: Profile = {
          id: 'dev-admin-id',
          role: 'admin',
          full_name: 'Dev Admin',
          phone: null,
          city: 'Karachi',
          bio: 'Development Admin Account',
          avatar_url: null,
          is_verified: true,
          onboarding_completed: true
        };

        setUser(mockUser);
        setProfile(mockProfile);
        return;
      }

      if (email === 'producer@sungat.com' && password === 'demo123456') {
        const mockUser = {
          id: 'dev-producer-id',
          email: 'producer@sungat.com',
          aud: 'authenticated',
          role: 'authenticated',
          created_at: new Date().toISOString(),
          user_metadata: { full_name: 'Dev Producer' },
          app_metadata: { provider: 'email' }
        } as unknown as User;

        const mockProfile: Profile = {
          id: 'dev-producer-id',
          role: 'production_house',
          full_name: 'Dev Producer',
          phone: null,
          city: 'Lahore',
          bio: 'Development Producer Account',
          avatar_url: null,
          is_verified: true,
          onboarding_completed: true
        };

        setUser(mockUser);
        setProfile(mockProfile);
        return;
      }

      if (email === 'jules@sungat.com' && password === 'demo123456') {
        const mockUser = {
          id: 'dev-talent-id',
          email: 'jules@sungat.com',
          aud: 'authenticated',
          role: 'authenticated',
          created_at: new Date().toISOString(),
          user_metadata: { full_name: 'Jules Talent' },
          app_metadata: { provider: 'email' }
        } as unknown as User;

        const mockProfile: Profile = {
          id: 'dev-talent-id',
          role: 'talent',
          full_name: 'Jules Talent',
          phone: null,
          city: 'Islamabad',
          bio: 'Development Talent Account',
          avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80',
          is_verified: true,
          onboarding_completed: true
        };

        setUser(mockUser);
        setProfile(mockProfile);
        return;
      }
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signOut = async () => {
    // DEV BYPASS: Clear local state if skipping Supabase
    if (user?.id === 'dev-admin-id' || user?.id === 'dev-producer-id') {
      setUser(null);
      setProfile(null);
      return;
    }

    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
  };

  const updatePassword = async (password: string) => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
  };

  const resendVerificationEmail = async (email: string) => {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: email,
    });
    if (error) throw error;
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      loading,
      signUp,
      signIn,
      signOut,
      resetPassword,
      updatePassword,
      resendVerificationEmail,
      refreshProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
