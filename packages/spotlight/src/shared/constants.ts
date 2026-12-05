// Shared constants used by both UI and server
export const CONTEXT_LINES_ENDPOINT = "/contextlines";
export const RAW_TYPES = new Set(["attachment", "replay_video", "statsd"]);
export const SENTRY_CONTENT_TYPE = "application/x-sentry-envelope";
// Spotlight has moved to `sentry local` (Sentry CLI v4); this is where users migrate.
export const MIGRATION_GUIDE_URL = "https://cli.sentry.dev/migrating-from-spotlight/";
