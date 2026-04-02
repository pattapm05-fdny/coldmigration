import { redirect } from "react-router";
import { getUserSession } from "./auth.server";
import type { Session, SessionData } from "~/types/auth";

type SessionWithData = Session & { sessionData: SessionData };

function getEnv(context: { cloudflare: { env: { TAR_DB: D1Database; SESSION_SECRET: string } } }) {
  return context.cloudflare.env;
}

export async function getOptionalSession(
  request: Request,
  context: { cloudflare: { env: { TAR_DB: D1Database; SESSION_SECRET: string } } }
): Promise<SessionWithData | null> {
  const env = getEnv(context);
  return getUserSession(env.TAR_DB, env.SESSION_SECRET, request);
}

export async function requireAdmin(
  request: Request,
  context: { cloudflare: { env: { TAR_DB: D1Database; SESSION_SECRET: string } } }
): Promise<SessionWithData> {
  const session = await getOptionalSession(request, context);
  if (!session || session.user_type !== "admin") {
    throw redirect("/login");
  }
  return session;
}

export async function requireAdminFull(
  request: Request,
  context: { cloudflare: { env: { TAR_DB: D1Database; SESSION_SECRET: string } } }
): Promise<SessionWithData> {
  const session = await requireAdmin(request, context);
  if (session.role !== "admin") {
    throw redirect("/unauthorized");
  }
  return session;
}

export async function requireEuser(
  request: Request,
  context: { cloudflare: { env: { TAR_DB: D1Database; SESSION_SECRET: string } } }
): Promise<SessionWithData> {
  const session = await getOptionalSession(request, context);
  if (!session || session.user_type !== "euser") {
    throw redirect("/login-euser");
  }
  return session;
}

export async function requireRequestOwner(
  request: Request,
  context: { cloudflare: { env: { TAR_DB: D1Database; SESSION_SECRET: string } } },
  requestId: number
): Promise<SessionWithData> {
  const session = await requireEuser(request, context);
  if (session.user_id !== requestId) {
    throw redirect("/unauthorized");
  }
  return session;
}
