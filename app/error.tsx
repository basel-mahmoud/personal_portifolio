"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled frontend error", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <h2 className="font-serif text-3xl text-text-primary">
          Something went wrong.
        </h2>
        <p className="mt-4 text-text-secondary">
          We&apos;re looking into it. Please try refreshing or retrying.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 bg-accent px-6 py-3 text-sm font-medium text-background"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
