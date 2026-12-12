// Signed-in pages read cookies, so they render per request behind this placeholder.
export default function Loading() {
  return (
    <main className="wrap flex flex-1 flex-col gap-6 py-10" aria-busy="true" aria-label="Loading">
      <div className="h-40 animate-pulse rounded-3xl bg-stone-200/70" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-72 animate-pulse rounded-[1.25rem] bg-stone-200/50" />
        <div className="h-72 animate-pulse rounded-[1.25rem] bg-stone-200/50" />
      </div>
    </main>
  );
}
