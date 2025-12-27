/**
 * Cloudflare Turnstile Server-Side Verification
 *
 * Use this utility to verify Turnstile tokens on your backend.
 * This prevents bots from bypassing client-side validation.
 */

interface TurnstileVerificationResponse {
  success: boolean;
  "error-codes"?: string[];
  challenge_ts?: string;
  hostname?: string;
}

/**
 * Verify a Turnstile token with Cloudflare's API
 *
 * @param token - The token received from the client
 * @param secretKey - Your Turnstile secret key
 * @param remoteIp - Optional: The user's IP address for additional validation
 * @returns Promise<boolean> - True if verification succeeds
 *
 * @example
 * ```typescript
 * const isValid = await verifyTurnstileToken(
 *   token,
 *   process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY,
 *   request.ip
 * );
 *
 * if (!isValid) {
 *   return res.status(400).json({ error: 'Invalid captcha' });
 * }
 * ```
 */
export async function verifyTurnstileToken(
  token: string,
  secretKey: string,
  remoteIp?: string
): Promise<boolean> {
  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);

    if (remoteIp) {
      formData.append("remoteip", remoteIp);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
      }
    );

    const data = (await response.json()) as TurnstileVerificationResponse;

    if (!data.success) {
      console.error("Turnstile verification failed:", data["error-codes"]);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error verifying Turnstile token:", error);
    return false;
  }
}

/**
 * Verify Turnstile token with detailed response
 *
 * @param token - The token received from the client
 * @param secretKey - Your Turnstile secret key
 * @param remoteIp - Optional: The user's IP address
 * @returns Promise<TurnstileVerificationResponse> - Full verification response
 */
export async function verifyTurnstileTokenDetailed(
  token: string,
  secretKey: string,
  remoteIp?: string
): Promise<TurnstileVerificationResponse> {
  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);

    if (remoteIp) {
      formData.append("remoteip", remoteIp);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
      }
    );

    return (await response.json()) as TurnstileVerificationResponse;
  } catch (error) {
    console.error("Error verifying Turnstile token:", error);
    return {
      success: false,
      "error-codes": ["internal-error"],
    };
  }
}

/**
 * Express/Node.js middleware for Turnstile verification
 *
 * @example
 * ```typescript
 * import { turnstileMiddleware } from './lib/turnstile-verify';
 *
 * app.post('/api/auth/login',
 *   turnstileMiddleware(process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY),
 *   async (req, res) => {
 *     // Token is verified, proceed with login
 *   }
 * );
 * ```
 */
export function turnstileMiddleware(secretKey: string) {
  return async (
    req: {
      body: { turnstileToken?: string };
      headers: Record<string, string | undefined>;
      ip?: string;
      connection?: { remoteAddress?: string };
    },
    res: {
      status: (code: number) => {
        json: (data: Record<string, unknown>) => void;
      };
    },
    next: () => void
  ) => {
    const token = req.body.turnstileToken || req.headers["x-turnstile-token"];

    if (!token) {
      return res.status(400).json({
        error: "Turnstile token is required",
      });
    }

    const remoteIp = req.ip || req.connection?.remoteAddress;
    const isValid = await verifyTurnstileToken(token, secretKey, remoteIp);

    if (!isValid) {
      return res.status(400).json({
        error: "Invalid or expired Turnstile token",
      });
    }

    next();
  };
}

/**
 * Supabase Edge Function example
 *
 * Use this in your Supabase Edge Functions to verify Turnstile tokens
 *
 * @example
 * ```typescript
 * import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
 * import { verifyTurnstileToken } from './turnstile-verify.ts'
 *
 * serve(async (req) => {
 *   const { turnstileToken } = await req.json()
 *   const secretKey = Deno.env.get('CLOUDFLARE_TURNSTILE_SECRET_KEY')!
 *
 *   const isValid = await verifyTurnstileToken(turnstileToken, secretKey)
 *
 *   if (!isValid) {
 *     return new Response(
 *       JSON.stringify({ error: 'Invalid captcha' }),
 *       { status: 400 }
 *     )
 *   }
 *
 *   // Proceed with your logic
 *   return new Response(JSON.stringify({ success: true }))
 * })
 * ```
 */

/**
 * Error codes reference:
 *
 * - missing-input-secret: The secret parameter was not passed
 * - invalid-input-secret: The secret parameter was invalid or did not exist
 * - missing-input-response: The response parameter was not passed
 * - invalid-input-response: The response parameter is invalid or has expired
 * - bad-request: The request was rejected because it was malformed
 * - timeout-or-duplicate: The response parameter has already been validated before
 * - internal-error: An internal error happened while validating the response
 */
