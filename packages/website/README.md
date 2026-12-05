# spotlightjs.com

Spotlight has moved to [`sentry local`](https://cli.sentry.dev/commands/local/) in Sentry CLI v4. This site only
redirects the old Spotlight docs pages to their cli.sentry.dev equivalents.

The redirects live in `astro.config.mjs`. Any other path serves `src/pages/404.astro`, which sends people to the
[migration guide](https://cli.sentry.dev/migrating-from-spotlight/). `public/install.sh` still installs the last
Spotlight binary for existing `curl | sh` users.
