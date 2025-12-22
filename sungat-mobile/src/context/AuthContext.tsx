import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../config/supabase';
import { Session, User, AuthError } from '@supabase/supabase-js';
import { Profile } from '../types';

interface AuthContextType {
    user: User | null;
    profile: Profile | null;
    session: Session | null;
    loading: boolean;
    signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
    signUp: (email: string, password: string, fullName: string, role: string) => Promise<{ error: AuthError | null }>;
    signInWithOAuth: (provider: 'google' | 'facebook', role?: string, fullName?: string) => Promise<{ error: AuthError | null }>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchProfile(session.user);
            } else {
                setLoading(false);
            }
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchProfile(session.user);
            } else {
                setProfile(null);
                setLoading(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (currentUser: User) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', currentUser.id)
                .maybeSingle();

            if (error) throw error;

            if (data) {
                setProfile(data as Profile);
            } else {
                // Profile doesn't exist, create it (likely social login)
                // In mobile, we might not have localStorage easily available for pending roles 
                // in the same way, but we can try to use what's in user_metadata
                const newProfile = {
                    id: currentUser.id,
                    full_name: currentUser.user_metadata.full_name || currentUser.user_metadata.name || currentUser.email?.split('@')[0] || 'New User',
                    avatar_url: currentUser.user_metadata.avatar_url || currentUser.user_metadata.picture,
                    role: (currentUser.user_metadata.role as Profile['role']) || 'client'
                };

                const { error: insertError } = await supabase
                    .from('profiles')
                    .insert(newProfile);

                if (insertError) throw insertError;
                setProfile(newProfile as Profile);
            }
        } catch (error) {
            console.error('Error fetching/creating profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const signIn = async (email: string, password: string) => {
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) {
            console.error(error);
            setLoading(false);
        }
        return { error };
    };

    const signInWithOAuth = async (provider: 'google' | 'facebook') => {
        setLoading(true);
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider,
            options: {
                redirectTo: 'com.sungat.app://login-callback', // This should match your app's deep link
                skipBrowserRedirect: false,
            }
        });
        if (error) {
            console.error(error);
            setLoading(false);
        }
        return { error };
    };

    const signUp = async (email: string, password: string, fullName: string, role: string) => {
        setLoading(true);
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    role: role,
                }
            }
        });

        if (error) {
            console.error(error);
            setLoading(false);
            return { error };
        }

        if (data.user) {
            // Try to create profile immediately
            try {
                await supabase.from('profiles').insert({
                    id: data.user.id,
                    full_name: fullName,
                    role: role as Profile['role'],
                });
            } catch (err) {
                console.warn('Profile creation failed (likely pending verification):', err);
            }
        }

        setLoading(false);
        return { error: null };
    };

    const signOut = async () => {
        setLoading(true);
        await supabase.auth.signOut();
        setProfile(null);
        setLoading(false);
    };

    return (
        <AuthContext.Provider value={{ user, profile, session, loading, signIn, signUp, signInWithOAuth, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
