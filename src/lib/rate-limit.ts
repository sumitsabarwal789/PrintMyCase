import "server-only";

import { headers } from "next/headers";

// Fixed-window rate limiter kept in server memory.
//
// Limits: memory is per server process. In the Docker container (one process) it is exact.
// On Vercel each serverless instance keeps its own count, so a determined attacker spread across
// instances gets more attempts; it still stops simple scripted abuse. For strict limits across
// instances, swap the Map for a shared store such as Upstash Redis.

type Window = { count: number; resetAt: number };

const buckets = new Map<string, Window>();
const MAX_KEYS = 10_000;

export type RateLimitRule = { limit: number; windowMs: number };

export const RATE_LIMITS = {
  contact: { limit: 5, windowMs: 10 * 60_000 },
  checkout: { limit: 10, windowMs: 10 * 60_000 },
  upload: { limit: 20, windowMs: 10 * 60_000 },
} satisfies Record<string, RateLimitRule>;

/** Returns true if the call is allowed, false once `key` has used up its limit. */
export function rateLimit(key: string, { limit, windowMs }: RateLimitRule): boolean {
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    if (buckets.size >= MAX_KEYS) {
      for (const [k, w] of buckets) if (w.resetAt <= now) buckets.delete(k);
      // Still full of live windows: drop the oldest entry rather than grow without bound.
      if (buckets.size >= MAX_KEYS) buckets.delete(buckets.keys().next().value!);
    }
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}

/** Best-effort client IP from the proxy headers Vercel (and most reverse proxies) set. */
export function clientIpFrom(h: Headers): string {
  return (
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

export async function clientIp(): Promise<string> {
  return clientIpFrom(await headers());
}
