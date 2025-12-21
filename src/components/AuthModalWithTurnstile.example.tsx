/**
 * Example: Integrating Cloudflare Turnstile into AuthModal
 * 
 * This file shows how to add Turnstile protection to your authentication forms.
 * Copy the relevant parts into your AuthModal.tsx component.
 */

import { useState } from 'react';
import { TurnstileWidget } from './TurnstileWidget';
import { supabase } from '../lib/supabase';

export function AuthModalWithTurnstile() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleTurnstileVerify = (token: string) => {
        setTurnstileToken(token);
        setError(''); // Clear any previous errors
    };

    const handleTurnstileError = () => {
        setError('Verification failed. Please try again.');
        setTurnstileToken(null);
    };

    const handleTurnstileExpire = () => {
        setError('Verification expired. Please verify again.');
        setTurnstileToken(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Check if Turnstile is verified
        if (!turnstileToken) {
            setError('Please complete the verification');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Option 1: Verify on client-side only (less secure)
            // Just proceed with authentication

            // Option 2: Verify on server-side (recommended)
            // Send token to your backend for verification
            const verifyResponse = await fetch('/api/verify-turnstile', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    turnstileToken,
                }),
            });

            if (!verifyResponse.ok) {
                throw new Error('Verification failed');
            }

            // Option 3: Use Supabase Edge Function
            const { data: verifyData, error: verifyError } = await supabase.functions.invoke(
                'verify-turnstile',
                {
                    body: { turnstileToken },
                }
            );

            if (verifyError || !verifyData?.success) {
                throw new Error('Verification failed');
            }

            // Proceed with authentication
            const { error: authError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (authError) throw authError;

            // Success!
            console.log('Login successful');

        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Sign In</h2>

            {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition-all duration-200"
                        placeholder="your.email@example.com"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition-all duration-200"
                        placeholder="••••••••"
                        required
                    />
                </div>

                {/* Cloudflare Turnstile Widget */}
                <div className="flex justify-center py-4">
                    <TurnstileWidget
                        siteKey={import.meta.env.VITE_CLOUDFLARE_TURNSTILE_SITE_KEY || ''}
                        onVerify={handleTurnstileVerify}
                        onError={handleTurnstileError}
                        onExpire={handleTurnstileExpire}
                        theme="light"
                        size="normal"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading || !turnstileToken}
                    className="w-full bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                >
                    {loading ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Please wait...
                        </span>
                    ) : (
                        'Sign In'
                    )}
                </button>
            </form>

            <div className="mt-4 text-center text-sm text-gray-600">
                <p>Protected by Cloudflare Turnstile</p>
            </div>
        </div>
    );
}

/**
 * Backend API Route Example (Express.js)
 * 
 * Create this route in your backend to verify Turnstile tokens
 * 
 * File: /api/verify-turnstile.ts
 */
/*
import { Request, Response } from 'express';
import { verifyTurnstileToken } from '../lib/turnstile-verify';

export async function verifyTurnstileHandler(req: Request, res: Response) {
  const { turnstileToken } = req.body;

  if (!turnstileToken) {
    return res.status(400).json({
      success: false,
      error: 'Turnstile token is required',
    });
  }

  const secretKey = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY!;
  const remoteIp = req.ip || req.connection.remoteAddress;

  const isValid = await verifyTurnstileToken(
    turnstileToken,
    secretKey,
    remoteIp
  );

  if (!isValid) {
    return res.status(400).json({
      success: false,
      error: 'Invalid or expired Turnstile token',
    });
  }

  return res.json({
    success: true,
  });
}
*/

/**
 * Supabase Edge Function Example
 * 
 * Create this in your Supabase project: supabase/functions/verify-turnstile/index.ts
 */
/*
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

interface TurnstileVerificationResponse {
  success: boolean;
  'error-codes'?: string[];
}

async function verifyTurnstileToken(
  token: string,
  secretKey: string,
  remoteIp?: string
): Promise<boolean> {
  try {
    const formData = new URLSearchParams();
    formData.append('secret', secretKey);
    formData.append('response', token);
    
    if (remoteIp) {
      formData.append('remoteip', remoteIp);
    }

    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData,
      }
    );

    const data: TurnstileVerificationResponse = await response.json();
    return data.success;
  } catch (error) {
    console.error('Error verifying Turnstile token:', error);
    return false;
  }
}

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    })
  }

  try {
    const { turnstileToken } = await req.json()
    
    if (!turnstileToken) {
      return new Response(
        JSON.stringify({ success: false, error: 'Token required' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    const secretKey = Deno.env.get('CLOUDFLARE_TURNSTILE_SECRET_KEY')!
    const isValid = await verifyTurnstileToken(turnstileToken, secretKey)

    if (!isValid) {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid token' }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    return new Response(
      JSON.stringify({ success: true }),
      { 
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }
})
*/
