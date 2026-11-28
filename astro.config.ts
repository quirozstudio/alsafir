import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const environment = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  site: environment.PUBLIC_SITE_URL || undefined,
  base: environment.PUBLIC_SITE_BASE || undefined,
  vite: {
    plugins: [tailwindcss()],
  },
});
