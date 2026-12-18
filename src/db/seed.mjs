import { neon } from "@neondatabase/serverless";
import pg from "pg";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

// Load .env manually if DATABASE_URL isn't already in process.env
if (!process.env.DATABASE_URL) {
  const envPath = path.resolve(process.cwd(), ".env");
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) process.env[key] = val;
    }
  }
}

async function seedAdmin() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("Error: DATABASE_URL tidak ditemukan di .env");
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash("Admin123!", 10);
  const isLocal = url.includes("localhost") || url.includes("127.0.0.1");

  if (isLocal) {
    const client = new pg.Client({ connectionString: url });
    await client.connect();
    const existing = await client.query(
      "SELECT id, username FROM users WHERE username = 'admin' LIMIT 1"
    );
    if (existing.rows.length > 0) {
      await client.query(
        `UPDATE users
         SET display_name = 'Administrator',
             password_hash = $1,
             role = 'admin',
             is_active = true,
             updated_at = NOW()
         WHERE username = 'admin'`,
        [passwordHash]
      );
      console.log("Admin user 'admin' berhasil diperbarui (password: Admin123!).");
    } else {
      await client.query(
        `INSERT INTO users (username, display_name, password_hash, role, is_active)
         VALUES ('admin', 'Administrator', $1, 'admin', true)`,
        [passwordHash]
      );
      console.log("Admin user 'admin' berhasil dibuat (password: Admin123!).");
    }
    await client.end();
  } else {
    const sql = neon(url);
    const existing = await sql`SELECT id, username FROM users WHERE username = 'admin' LIMIT 1`;
    if (existing.length > 0) {
      await sql`
        UPDATE users
        SET display_name = 'Administrator',
            password_hash = ${passwordHash},
            role = 'admin',
            is_active = true,
            updated_at = NOW()
        WHERE username = 'admin'
      `;
      console.log("Admin user 'admin' berhasil diperbarui (password: Admin123!).");
    } else {
      await sql`
        INSERT INTO users (username, display_name, password_hash, role, is_active)
        VALUES ('admin', 'Administrator', ${passwordHash}, 'admin', true)
      `;
      console.log("Admin user 'admin' berhasil dibuat (password: Admin123!).");
    }
  }
}

seedAdmin()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Gagal menjalankan seeder:", err);
    process.exit(1);
  });
