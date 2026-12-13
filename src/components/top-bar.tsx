import Link from "next/link";

import { OWNER } from "@/lib/studio";

/** The R mark, the same as on the studio pages. */
export function Mark() {
  return (
    <span className="grid size-8 place-items-center rounded-lg bg-ink text-white" style={{ fontFamily: "var(--font-fraunces), serif", fontWeight: 600, fontSize: "1.1rem" }} aria-hidden>
      {OWNER.name[0]}
    </span>
  );
}

export function TopBar({ email, admin }: { email: string; admin?: boolean }) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/portal" className="flex items-center gap-2.5 font-semibold">
          <Mark />
          {OWNER.name}<span className="font-normal text-muted">· Client portal</span>
          {admin && <span className="rounded-full border border-line bg-white px-2 py-0.5 text-xs font-medium text-muted">Admin</span>}
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-muted sm:inline">{email}</span>
          <form action="/auth/signout" method="post"><button className="btn-ghost">Sign out</button></form>
        </div>
      </div>
    </header>
  );
}
