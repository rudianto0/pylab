import crypto from "crypto";
import { cookies } from "next/headers";

export const COOKIE_NAME = "learnpy_session";

export interface SessionPayload {
  userId: string;
  username: string;
  displayName: string;
  role: "admin" | "user";
}

function getSecret() {
  return process.env.AUTH_SECRET || "learnpy-dev-secret-change-in-prod";
}

export function signSessionToken(payload: SessionPayload): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(data).digest("base64url");
  return `${data}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expected = crypto.createHmac("sha256", getSecret()).update(data).digest("base64url");
  if (sig !== expected) return null;
  try {
    return JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as SessionPayload;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function generateRecoveryCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // avoid ambiguous 0/O, 1/I
  const segment = () =>
    Array.from({ length: 4 }, () => chars[crypto.randomInt(0, chars.length)]).join("");
  return `LPY-${segment()}-${segment()}-${segment()}`;
}
