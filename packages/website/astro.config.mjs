import vercel from "@astrojs/vercel";
import { defineConfig } from "astro/config";
import { CLI_DOCS, MIGRATION } from "./src/urls.mjs";

// Spotlight has moved to `sentry local` in Sentry CLI v4, so this site only
// redirects the old Spotlight pages to their cli.sentry.dev equivalents.
const LOCAL = `${CLI_DOCS}/commands/local/`;
const LOCAL_RUN = `${LOCAL}#sentry-local-run-command`;
const LOCAL_SERVE = `${LOCAL}#sentry-local-serve`;
const SDK_SETUP = `${MIGRATION}#sdk-setup`;
const CONTRIBUTING = `${CLI_DOCS}/contributing/`;
const AGENTS = `${MIGRATION}#agents-instead-of-spotlight-mcp`;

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
    "/docs/desktop-app": `${MIGRATION}#viewer-instead-of-the-desktop-app`,

    "/docs/sidecar": LOCAL_SERVE,
    "/docs/sidecar/docker": `${MIGRATION}#docker`,
    "/docs/sidecar/npx": LOCAL_SERVE,
    "/docs/sidecar/webpack": LOCAL_SERVE,

    "/docs/mcp": AGENTS,
    "/docs/mcp/tools": AGENTS,
    "/docs/mcp/workflows": AGENTS,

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

    // Linked from SDK debug messages and the changelog.
    "/sidecar": LOCAL_SERVE,
    "/sidecar/npx": LOCAL_SERVE,
    "/setup": MIGRATION,
    "/setup/nextjs": SDK_SETUP,
    "/setup/migration": MIGRATION,
  },
  output: "static",
  adapter: vercel(),
});
