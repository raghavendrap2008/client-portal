"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/studio/icons";
import type { NavItem } from "@/components/top-bar";

export function NavLinks({ items, variant }: { items: NavItem[]; variant: "side" | "tab" }) {
  const path = usePathname();
  // A section is active on its own page and its sub-pages; the home tab only on itself.
  const active = (href: string) => path === href || (href.split("/").length > 2 && path.startsWith(href + "/"));
  return items.map((it) => {
    const on = !it.external && active(it.href);
    const cls = variant === "side"
      ? `flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${on ? "bg-white text-ink shadow-sm ring-1 ring-line" : "text-muted hover:bg-white/70 hover:text-ink"}`
      : `flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition ${on ? "text-ink" : "text-muted"}`;
    const body = (
      <>
        <span className={variant === "tab" && on ? "grid h-7 w-12 place-items-center rounded-full bg-ink text-white" : "grid h-7 w-7 place-items-center"}>
          <Icon name={it.icon} className="size-5" />
        </span>
        <span className="truncate">{it.label}</span>
      </>
    );
    return it.external
      ? <a key={it.href} href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
      : <Link key={it.href} href={it.href} aria-current={on ? "page" : undefined} className={cls}>{body}</Link>;
  });
}
