import { NextRequest, NextResponse } from "next/server";

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 50;

function getAllowedOrigins() {
  const fromEnv = process.env.ALLOWED_ORIGINS ?? "";
  return fromEnv
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function sanitizeText(value: string) {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
}

export function sanitizeMultilineText(value: string) {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "")
    .trim();
}

export function applyCors(request: NextRequest, response: NextResponse) {
  const origin = request.headers.get("origin");
  const allowedOrigins = getAllowedOrigins();
  const allowOrigin =
    !origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)
      ? origin ?? "*"
      : "null";

  response.headers.set("Access-Control-Allow-Origin", allowOrigin);
  response.headers.set("Vary", "Origin");
  response.headers.set(
    "Access-Control-Allow-Methods",
    "GET,POST,DELETE,OPTIONS"
  );
  response.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, x-admin-key"
  );
  return response;
}

export function preflightResponse(request: NextRequest) {
  return applyCors(request, new NextResponse(null, { status: 204 }));
}

export function withCors(request: NextRequest, response: NextResponse) {
  return applyCors(request, response);
}

export function checkRateLimit(request: NextRequest, keyPrefix: string) {
  const ip = getClientIp(request);
  const key = `${keyPrefix}:${ip}`;
  const now = Date.now();
  const current = rateLimitStore.get(key);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return {
      allowed: true as const,
      remaining: RATE_LIMIT_MAX_REQUESTS - 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false as const,
      remaining: 0,
      resetAt: current.resetAt,
    };
  }

  current.count += 1;
  rateLimitStore.set(key, current);
  return {
    allowed: true as const,
    remaining: RATE_LIMIT_MAX_REQUESTS - current.count,
    resetAt: current.resetAt,
  };
}

export function assertAdminAccess(request: NextRequest) {
  const adminKey = process.env.ADMIN_API_KEY;
  const incoming = request.headers.get("x-admin-key");
  return Boolean(adminKey && incoming && incoming === adminKey);
}
