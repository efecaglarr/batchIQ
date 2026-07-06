import postgres from "postgres";

type Sql = ReturnType<typeof postgres>;

declare global {
  // eslint-disable-next-line no-var
  var __sql: Sql | undefined;
}

function createClient(): Sql {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set.");
  }
  return postgres(url, {
    // Keep the pool small: Vercel runs many short-lived instances and
    // Supabase's pooler handles the real multiplexing.
    max: 5,
    // Supabase's transaction pooler (port 6543) does not support
    // prepared statements.
    prepare: false,
  });
}

// Lazy singleton: the client is created on first query, not at import time,
// so `next build` succeeds without DATABASE_URL. Cached on globalThis to
// survive hot reloads in dev without exhausting connections.
export function getSql(): Sql {
  if (!globalThis.__sql) {
    globalThis.__sql = createClient();
  }
  return globalThis.__sql;
}
