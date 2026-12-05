import { MIGRATION_GUIDE_URL } from "@spotlight/shared/constants.ts";
import { ReactComponent as CrossIcon } from "@spotlight/ui/assets/cross.svg";
import { useState } from "react";

/**
 * Tells users that Spotlight has moved to `sentry local`. It is dismissible,
 * but the dismissal is not persisted, so it shows again on every start.
 */
export function MovedNotice() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) {
    return null;
  }

  return (
    <aside
      aria-label="Spotlight has moved"
      className="bg-primary-900 border-primary-500 fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-3 rounded-md border p-4 text-sm shadow-lg"
    >
      <div className="flex-1">
        <p className="font-semibold">
          Spotlight has moved to <code className="bg-primary-800 rounded px-1">sentry local</code>
        </p>
        <p className="text-primary-200 mt-1">
          Spotlight 4.x won't get more updates. Sentry CLI's{" "}
          <code className="bg-primary-800 rounded px-1">sentry local</code> replaces it, and the viewer is at{" "}
          <a href="https://local.sentry.dev" target="_blank" rel="noopener noreferrer" className="underline">
            local.sentry.dev
          </a>
          .
        </p>
        <a
          href={MIGRATION_GUIDE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-100 mt-2 inline-block font-medium underline"
        >
          Read the migration guide
        </a>
      </div>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => setDismissed(true)}
        className="text-primary-300 hover:text-primary-100 rounded p-1"
      >
        <CrossIcon className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
