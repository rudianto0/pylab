import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

let localPool: Pool | null = null;

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;

  if (url.includes("localhost") || url.includes("127.0.0.1")) {
    if (!localPool) {
      localPool = new Pool({ connectionString: url });
    }
    return drizzlePg(localPool, { schema });
  }

  const sql = neon(url);
  return drizzleNeon(sql, { schema });
}
