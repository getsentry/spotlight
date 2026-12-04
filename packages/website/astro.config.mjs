import vercel from "@astrojs/vercel";
import { defineConfig } from "astro/config";
import { CLI_DOCS, MIGRATION } from "./src/urls.mjs";

// Spotlight has moved to `sentry local` in Sentry CLI v4, so this site only
// redirects the old Spotlight pages to their cli.sentry.dev equivalents.
const LOCAL = `${CLI_DOCS}/commands/local/`;
const LOCAL_RUN = `${LOCAL}#sentry-local-run-command`;
const LOCAL_SERVE = `${LOCAL}#sentry-local-serve`;
const SDK_SETUP = `${LOCAL}#sdk-setup`;
const MCP = `${CLI_DOCS}/agent-guidance/#capture-events-locally-spotlight`;
const CONTRIBUTING = `${CLI_DOCS}/contributing/`;

export default defineConfig({
  site: "https://spotlightjs.com",
  // The old pages lived at `/docs/foo/`. "never" makes Vercel send `/docs/foo/`
  // to `/docs/foo` first, which the redirects below match.
  trailingSlash: "never",
  redirects: {
    "/": MIGRATION,
    "/docs": MIGRATION,
    "/docs/getting-started": MIGRATION,
    "/docs/about": MIGRATION,
    "/docs/architecture": MIGRATION,

    "/docs/cli": LOCAL_RUN,
    "/docs/cli/run": LOCAL_RUN,
    "/docs/cli/tail": `${LOCAL}#tail-output`,
    "/docs/cli/reference": `${LOCAL}#commands`,
    "/docs/quickstart/turborepo": LOCAL_RUN,
    "/docs/quickstart/nextjs": SDK_SETUP,
    "/docs/sdk": SDK_SETUP,
    "/docs/desktop-app": `${LOCAL}#browser-ui`,

    "/docs/sidecar": LOCAL_SERVE,
    "/docs/sidecar/docker": `${CLI_DOCS}/getting-started/#docker`,
    "/docs/sidecar/npx": LOCAL_SERVE,
    "/docs/sidecar/webpack": LOCAL_SERVE,

    "/docs/mcp": MCP,
    "/docs/mcp/tools": MCP,
    "/docs/mcp/workflows": MCP,

    "/docs/reference/console": LOCAL,
    "/docs/reference/integration": LOCAL,
    "/docs/reference/integrationpanel": LOCAL,

    "/docs/contribute": CONTRIBUTING,
    "/docs/contribute/commits": CONTRIBUTING,
    "/docs/contribute/development": CONTRIBUTING,
    "/docs/contribute/docs": CONTRIBUTING,
    "/docs/contribute/releases": CONTRIBUTING,

    // Older URLs that the README and CONTRIBUTING.md linked to.
    "/about": MIGRATION,
    "/contribute": CONTRIBUTING,
    "/docs/reference/configuration": LOCAL,
  },
  output: "static",
  adapter: vercel(),
});
