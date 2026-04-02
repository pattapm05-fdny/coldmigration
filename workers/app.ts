import { createRequestHandler } from "react-router";

declare module "react-router" {
  export interface AppLoadContext {
    cloudflare: {
      env: Env & {
        TAR_DB: D1Database;
        TAR_DOCS: R2Bucket;
        SESSION_SECRET: string;
      };
      ctx: ExecutionContext;
    };
  }
}

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE
);

export default {
  async fetch(request, env, ctx) {
    return requestHandler(request, {
      cloudflare: { env, ctx },
    });
  },

  async scheduled(event, env, ctx) {
    // Clean up expired sessions daily
    ctx.waitUntil(
      env.TAR_DB.prepare("DELETE FROM sessions WHERE expires_at <= datetime('now')").run()
    );
  },
} satisfies ExportedHandler<Env>;
