import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { users } from "@/db/schema";
import {
  COOKIE_NAME,
  generateRecoveryCode,
  getServerSession,
  signSessionToken,
} from "@/lib/auth";

export async function GET() {
  const session = await getServerSession();
  if (!session) return NextResponse.json({ user: null });

  const db = getDb();
  if (db) {
    const [row] = await db.select().from(users).where(eq(users.id, session.userId));
    if (!row || !row.isActive) {
      const res = NextResponse.json({ user: null });
      res.cookies.delete(COOKIE_NAME);
      return res;
    }
    return NextResponse.json({
      user: {
        id: row.id,
        username: row.username,
        displayName: row.displayName,
        role: row.role as "admin" | "user",
      },
    });
  }

  return NextResponse.json({
    user: {
      id: session.userId,
      username: session.username,
      displayName: session.displayName,
      role: session.role,
    },
  });
}

export async function POST(req: Request) {
  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "Database Neon belum dikonfigurasi (DATABASE_URL kosong). Gunakan Guest Mode." },
      { status: 503 }
    );
  }

  const body = await req.json();
  const { action } = body;

  if (action === "logout") {
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(COOKIE_NAME);
    return res;
  }

  if (action === "register") {
    const username = String(body.username || "").trim().toLowerCase();
    const displayName = String(body.displayName || "").trim();
    const password = String(body.password || "");

    if (!/^[a-z0-9_]{3,24}$/.test(username)) {
      return NextResponse.json(
        { error: "Username harus 3–24 karakter (huruf kecil, angka, atau underscore tanpa spasi)." },
        { status: 400 }
      );
    }
    if (!displayName) {
      return NextResponse.json({ error: "Display name wajib diisi." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password minimal 6 karakter." }, { status: 400 });
    }

    const existing = await db.select().from(users).where(eq(users.username, username));
    if (existing.length > 0) {
      return NextResponse.json({ error: "Username sudah dipakai, coba yang lain." }, { status: 409 });
    }

    const recoveryCode = generateRecoveryCode();
    const passwordHash = await bcrypt.hash(password, 10);
    const recoveryCodeHash = await bcrypt.hash(recoveryCode, 10);

    // Role is strictly hardcoded to "user" on public registration
    const [created] = await db
      .insert(users)
      .values({
        username,
        displayName,
        passwordHash,
        recoveryCodeHash,
        role: "user",
        isActive: true,
      })
      .returning();

    const token = signSessionToken({
      userId: created.id,
      username: created.username,
      displayName: created.displayName,
      role: "user",
    });

    const res = NextResponse.json({
      user: {
        id: created.id,
        username: created.username,
        displayName: created.displayName,
        role: "user",
      },
      recoveryCode,
    });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  }

  if (action === "login") {
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!username || !password) {
      return NextResponse.json({ error: "Username dan password wajib diisi." }, { status: 400 });
    }

    const [user] = await db.select().from(users).where(eq(users.username, username));
    if (!user) {
      return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });
    }
    if (!user.isActive) {
      return NextResponse.json(
        { error: "Akun kamu sedang dinonaktifkan (Inactive) oleh Admin." },
        { status: 403 }
      );
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });
    }

    const role = user.role === "admin" ? "admin" : "user";
    const token = signSessionToken({
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
      role,
    });

    const res = NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        role,
      },
    });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  }

  if (action === "forgot_password") {
    const username = String(body.username || "").trim().toLowerCase();
    const recoveryCode = String(body.recoveryCode || "").trim().toUpperCase();
    const newPassword = String(body.newPassword || "");

    if (!username || !recoveryCode || newPassword.length < 6) {
      return NextResponse.json(
        { error: "Username, Recovery Code, dan Password Baru (min. 6 karakter) wajib diisi." },
        { status: 400 }
      );
    }

    const [user] = await db.select().from(users).where(eq(users.username, username));
    if (!user || !user.recoveryCodeHash) {
      return NextResponse.json(
        { error: "Username tidak ditemukan atau tidak memiliki Recovery Code." },
        { status: 404 }
      );
    }
    if (!user.isActive) {
      return NextResponse.json(
        { error: "Akun sedang dinonaktifkan. Hubungi Admin." },
        { status: 403 }
      );
    }

    const validCode = await bcrypt.compare(recoveryCode, user.recoveryCodeHash);
    if (!validCode) {
      return NextResponse.json({ error: "Recovery Code tidak cocok." }, { status: 401 });
    }

    // Rotate recovery code on successful password reset
    const newRecoveryCode = generateRecoveryCode();
    const newPasswordHash = await bcrypt.hash(newPassword, 10);
    const newRecoveryCodeHash = await bcrypt.hash(newRecoveryCode, 10);

    await db
      .update(users)
      .set({
        passwordHash: newPasswordHash,
        recoveryCodeHash: newRecoveryCodeHash,
        updatedAt: new Date(),
      })
      .where(eq(users.id, user.id));

    return NextResponse.json({
      ok: true,
      newRecoveryCode,
    });
  }

  return NextResponse.json({ error: "Aksi tidak valid." }, { status: 400 });
}
