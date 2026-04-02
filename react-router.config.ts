import type { Config } from "@react-router/dev/config";

export default {
  ssr: true,
  allowedActionOrigins: ["*.fdnycloud.org"],
  future: {
    v8_viteEnvironmentApi: true,
  },
} satisfies Config;
