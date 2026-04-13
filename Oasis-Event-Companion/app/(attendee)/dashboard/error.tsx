"use client";

import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard Error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-surface p-6 rounded-xl border border-danger/50 space-y-4 text-center">
        <h2 className="text-2xl font-heading font-bold text-danger">Something went wrong!</h2>
        <p className="text-foreground/80 text-sm">We couldn&apos;t load the live venue data. Please check your connection.</p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-semibold hover:bg-primary/90 transition-colors"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
