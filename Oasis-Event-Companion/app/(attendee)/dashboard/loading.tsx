export default function DashboardLoading() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <div className="h-10 w-3/4 bg-surface rounded-md animate-pulse" />
        <div className="h-6 w-1/2 bg-surface/50 rounded-md animate-pulse" />
        
        <section className="h-36 bg-surface rounded-xl border border-surface/50 animate-pulse" />
        <section className="h-48 bg-surface rounded-xl border border-surface/50 animate-pulse" />
      </div>
    </main>
  );
}
