// Signed-in pages read cookies, so they render per request behind this placeholder.
export default function Loading() {
  return <main className="wrap flex-1 py-10 text-stone-500" aria-busy="true">Loading…</main>;
}
