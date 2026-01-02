/// Cloudflare Worker Types Minimal Definition
type KVNamespace = {
  get(key: string, options?: unknown): Promise<unknown>;
  put(
    key: string,
    value: string | ArrayBuffer | ReadableStream,
    options?: unknown
  ): Promise<void>;
};

interface CFRequest extends Request {
  cf?: {
    botManagement?: { score: number };
    [key: string]: unknown;
  };
}

/**
 * Cloudflare Worker for Advanced Security
 *
 * This worker provides additional security layers including:
 * - Request validation
 * - Rate limiting
 * - Bot detection
 * - Security headers
 * - Request logging
 *
 * Deploy this to Cloudflare Workers for enhanced protection.
 */

// Configuration
const CONFIG = {
  // Rate limiting (requests per minute)
  RATE_LIMIT: {
    "/api/auth/login": 5,
    "/api/auth/signup": 3,
    "/api/*": 100,
  },

  // Blocked user agents (regex patterns)
  BLOCKED_USER_AGENTS: [/curl/i, /wget/i, /python-requests/i, /scrapy/i],

  // Allowed origins for CORS
  ALLOWED_ORIGINS: [
    "https://sungat.com",
    "https://www.sungat.com",
    "http://localhost:3000",
    "http://localhost:3001",
  ],

  // Security headers
  SECURITY_HEADERS: {
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "X-XSS-Protection": "1; mode=block",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "geolocation=(), microphone=(), camera=()",
  },
};

// Rate limiting using Cloudflare KV
async function checkRateLimit(request: Request, env: Env): Promise<boolean> {
  const url = new URL(request.url);
  const path = url.pathname;
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";

  // Find matching rate limit rule
  let limit = 100; // default
  for (const [pattern, value] of Object.entries(CONFIG.RATE_LIMIT)) {
    if (path.match(new RegExp(pattern.replace("*", ".*")))) {
      limit = value;
      break;
    }
  }

  // Create rate limit key
  const key = `ratelimit:${ip}:${path}`;
  const now = Date.now();
  const windowMs = 60000; // 1 minute

  // Get current count from KV
  const data = (await env.RATE_LIMIT_KV?.get(key, "json")) as {
    count: number;
    timestamp: number;
  } | null;

  if (!data || now - data.timestamp > windowMs) {
    // New window, reset counter
    await env.RATE_LIMIT_KV?.put(
      key,
      JSON.stringify({ count: 1, timestamp: now }),
      { expirationTtl: 60 }
    );
    return true;
  }

  if (data.count >= limit) {
    // Rate limit exceeded
    return false;
  }

  // Increment counter
  await env.RATE_LIMIT_KV?.put(
    key,
    JSON.stringify({ count: data.count + 1, timestamp: data.timestamp }),
    { expirationTtl: 60 }
  );

  return true;
}

// Check if user agent is blocked
function isBlockedUserAgent(userAgent: string): boolean {
  return CONFIG.BLOCKED_USER_AGENTS.some((pattern) => pattern.test(userAgent));
}

// Validate request for common attacks
function validateRequest(request: Request): {
  valid: boolean;
  reason?: string;
} {
  const url = new URL(request.url);

  // Check for SQL injection patterns
  const sqlPatterns = [
    /union\s+select/i,
    /drop\s+table/i,
    /insert\s+into/i,
    /delete\s+from/i,
    /'.*or.*'.*=.*'/i,
  ];

  const queryString = url.search.toLowerCase();
  for (const pattern of sqlPatterns) {
    if (pattern.test(queryString)) {
      return { valid: false, reason: "SQL injection attempt detected" };
    }
  }

  // Check for XSS patterns
  const xssPatterns = [/<script/i, /javascript:/i, /onerror=/i, /onload=/i];

  for (const pattern of xssPatterns) {
    if (pattern.test(queryString)) {
      return { valid: false, reason: "XSS attempt detected" };
    }
  }

  // Check for path traversal
  if (url.pathname.includes("../") || url.pathname.includes("..\\")) {
    return { valid: false, reason: "Path traversal attempt detected" };
  }

  return { valid: true };
}

// Add security headers to response
function addSecurityHeaders(response: Response): Response {
  const newHeaders = new Headers(response.headers);

  for (const [key, value] of Object.entries(CONFIG.SECURITY_HEADERS)) {
    newHeaders.set(key, value);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}

// Handle CORS
function handleCORS(request: Request): Response | null {
  const origin = request.headers.get("Origin");

  if (request.method === "OPTIONS") {
    // Preflight request
    if (origin && CONFIG.ALLOWED_ORIGINS.includes(origin)) {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
          "Access-Control-Max-Age": "86400",
        },
      });
    }
    return new Response("Forbidden", { status: 403 });
  }

  return null;
}

// Log security events
async function logSecurityEvent(
  env: Env,
  event: {
    type: string;
    ip: string;
    path: string;
    reason: string;
    timestamp: number;
  }
): Promise<void> {
  // Log to Cloudflare Analytics or external service
  console.log("Security Event:", event);

  // Optionally store in KV for analysis
  const key = `security:${event.timestamp}:${event.ip}`;
  await env.SECURITY_LOGS_KV?.put(key, JSON.stringify(event), {
    expirationTtl: 86400, // 24 hours
  });
}

// Main worker handler
export default {
  async fetch(request: CFRequest, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const userAgent = request.headers.get("User-Agent") || "";

    // Handle CORS preflight
    const corsResponse = handleCORS(request);
    if (corsResponse) return corsResponse;

    // Check user agent
    if (isBlockedUserAgent(userAgent)) {
      await logSecurityEvent(env, {
        type: "BLOCKED_USER_AGENT",
        ip,
        path: url.pathname,
        reason: `Blocked user agent: ${userAgent}`,
        timestamp: Date.now(),
      });

      return new Response("Forbidden", { status: 403 });
    }

    // Validate request
    const validation = validateRequest(request);
    if (!validation.valid) {
      await logSecurityEvent(env, {
        type: "MALICIOUS_REQUEST",
        ip,
        path: url.pathname,
        reason: validation.reason || "Unknown",
        timestamp: Date.now(),
      });

      return new Response("Bad Request", { status: 400 });
    }

    // Check rate limit
    const rateLimitOk = await checkRateLimit(request, env);
    if (!rateLimitOk) {
      await logSecurityEvent(env, {
        type: "RATE_LIMIT_EXCEEDED",
        ip,
        path: url.pathname,
        reason: "Too many requests",
        timestamp: Date.now(),
      });

      return new Response("Too Many Requests", {
        status: 429,
        headers: {
          "Retry-After": "60",
        },
      });
    }

    // Check Cloudflare bot score (if available)
    const botScore = request.cf?.botManagement?.score;
    if (botScore !== undefined && botScore < 30) {
      // Likely a bot, challenge or block
      await logSecurityEvent(env, {
        type: "BOT_DETECTED",
        ip,
        path: url.pathname,
        reason: `Bot score: ${botScore}`,
        timestamp: Date.now(),
      });

      // You can return a challenge page here
      // For now, we'll allow but log
    }

    // Forward request to origin
    const response = await fetch(request);

    // Add security headers
    const secureResponse = addSecurityHeaders(response);

    // Add CORS headers if needed
    const origin = request.headers.get("Origin");
    if (origin && CONFIG.ALLOWED_ORIGINS.includes(origin)) {
      const headers = new Headers(secureResponse.headers);
      headers.set("Access-Control-Allow-Origin", origin);
      headers.set("Access-Control-Allow-Credentials", "true");

      return new Response(secureResponse.body, {
        status: secureResponse.status,
        statusText: secureResponse.statusText,
        headers,
      });
    }

    return secureResponse;
  },
};

// Environment interface
interface Env {
  RATE_LIMIT_KV?: KVNamespace;
  SECURITY_LOGS_KV?: KVNamespace;
}
