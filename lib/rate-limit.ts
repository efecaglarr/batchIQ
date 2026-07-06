// Simple fixed-window in-memory rate limiter, keyed by IP.
// Limitation (documented in README): state lives in a single server
// process, so it resets on redeploy and is not shared across multiple
// serverless instances. Acceptable for a v1 waitlist form.

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 10;

type RateWindow = { count: number; resetAt: number };

const windows = new Map<string, RateWindow>();

export function isRateLimited(ip: string): boolean {
  const now = Date.now();

  // Opportunistic cleanup so the map does not grow unbounded.
  if (windows.size > 10_000) {
    for (const [key, win] of windows) {
      if (win.resetAt <= now) windows.delete(key);
    }
  }

  const current = windows.get(ip);
  if (!current || current.resetAt <= now) {
    windows.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  current.count += 1;
  return current.count > MAX_REQUESTS;
}
