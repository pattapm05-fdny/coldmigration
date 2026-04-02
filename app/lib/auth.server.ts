import { createSession as dbCreateSession, getSession as dbGetSession, deleteSession as dbDeleteSession } from "./db.server";
import type { Session, SessionData } from "~/types/auth";

const COOKIE_NAME = "tar_session";
const SESSION_TTL = 24 * 60 * 60 * 1000; // 1 day

export async function signCookie(sessionId: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(sessionId));
  const sig = btoa(String.fromCharCode(...new Uint8Array(signature)));
  return `${sessionId}.${sig}`;
}

export async function verifyCookie(cookie: string, secret: string): Promise<string | null> {
  const dotIndex = cookie.lastIndexOf(".");
  if (dotIndex === -1) return null;

  const sessionId = cookie.slice(0, dotIndex);
  const sig = cookie.slice(dotIndex + 1);

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );

  const sigBytes = Uint8Array.from(atob(sig), (c) => c.charCodeAt(0));
  const valid = await crypto.subtle.verify("HMAC", key, sigBytes, encoder.encode(sessionId));
  return valid ? sessionId : null;
}

export function parseCookieHeader(request: Request): string | null {
  const header = request.headers.get("Cookie");
  if (!header) return null;

  for (const part of header.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === COOKIE_NAME) {
      return rest.join("=");
    }
  }
  return null;
}

export async function createUserSession(
  db: D1Database,
  secret: string,
  userType: "admin" | "euser",
  userId: number,
  role?: string,
  sessionData?: SessionData
): Promise<string> {
  const sessionId = crypto.randomUUID();
  await dbCreateSession(db, {
    id: sessionId,
    user_type: userType,
    user_id: userId,
    role,
    data: sessionData ? JSON.stringify(sessionData) : undefined,
  });

  const signed = await signCookie(sessionId, secret);
  return `${COOKIE_NAME}=${signed}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL / 1000}`;
}

export async function getUserSession(
  db: D1Database,
  secret: string,
  request: Request
): Promise<(Session & { sessionData: SessionData }) | null> {
  const cookie = parseCookieHeader(request);
  if (!cookie) return null;

  const sessionId = await verifyCookie(cookie, secret);
  if (!sessionId) return null;

  const session = await dbGetSession(db, sessionId);
  if (!session) return null;

  const sessionData: SessionData = session.data ? JSON.parse(session.data) : {};
  return { ...session, sessionData };
}

export async function destroySession(db: D1Database, secret: string, request: Request): Promise<string> {
  const cookie = parseCookieHeader(request);
  if (cookie) {
    const sessionId = await verifyCookie(cookie, secret);
    if (sessionId) {
      await dbDeleteSession(db, sessionId);
    }
  }
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export async function hashPassword(password: string): Promise<string> {
  const { scryptSync, randomBytes } = await import("node:crypto");
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const { scryptSync } = await import("node:crypto");
  const [salt, hash] = stored.split(":");
  const testHash = scryptSync(password, salt, 64).toString("hex");
  return hash === testHash;
}
