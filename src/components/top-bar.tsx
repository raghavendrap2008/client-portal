import Link from "next/link";

import { OWNER } from "@/lib/studio";
import { Icon, type IconName } from "@/components/studio/icons";
import { NavLinks } from "@/components/nav-links";
import { WineArt } from "@/components/wine-art";

/** The R mark, the same as on the studio pages. */
export function Mark() {
  return (
    <span className="grid size-8 place-items-center rounded-lg bg-wine text-white" style={{ fontFamily: "var(--font-fraunces), serif", fontWeight: 600, fontSize: "1.1rem" }} aria-hidden>
      {OWNER.name[0]}
    </span>
  );
}

export type NavItem = { href: string; label: string; icon: IconName; external?: boolean };

/** App frame for signed-in pages: top bar, sidebar on wide screens, tab bar along the bottom on phones. */
export function AppShell({ email, admin, nav, children }: { email: string; admin?: boolean; nav: NavItem[]; children: React.ReactNode }) {
  return (
    <>
      <WineArt />
      <header className="sticky top-0 z-20 border-b border-line bg-paper">
        <div className="flex h-16 items-center justify-between gap-4 px-5 lg:px-8">
          <Link href="/portal" className="flex min-w-0 items-center gap-2.5 font-semibold">
            <Mark />
            <span className="truncate">{OWNER.name}<span className="hidden font-normal text-muted sm:inline"> · Client portal</span></span>
            {admin && <span className="rounded-full border border-line bg-white px-2 py-0.5 text-xs font-medium text-muted">Admin</span>}
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-muted md:inline">{email}</span>
            <form action="/auth/signout" method="post"><button className="btn-ghost">Sign out</button></form>
          </div>
        </div>
      </header>
      <div className="flex flex-1">
        <nav aria-label="Main" data-glide="side" className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 flex-col gap-1 border-r border-line p-4 lg:flex">
          <NavLinks items={nav} variant="side" />
        </nav>
        <div className="min-w-0 flex-1 pb-24 lg:pb-0" data-shell>{children}</div>
      </div>
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="mx-auto grid max-w-lg" data-glide="tab" style={{ gridTemplateColumns: `repeat(${nav.length}, minmax(0, 1fr))` }}>
          <NavLinks items={nav} variant="tab" />
        </div>
      </nav>
    </>
  );
}

export { Icon };
