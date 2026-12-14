import { requireUser } from "@/lib/supabase";
import { AppShell, type NavItem } from "@/components/top-bar";

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Home", icon: "layout" },
  { href: "/dashboard/progress", label: "Progress", icon: "list" },
  { href: "/dashboard/updates", label: "Updates", icon: "news" },
  { href: "/dashboard/website", label: "Website", icon: "globe" },
  { href: "/dashboard/help", label: "Help", icon: "help" },
];

export default async function ClientLayout({ children }: LayoutProps<"/dashboard">) {
  const { user, isAdmin } = await requireUser();
  return <AppShell email={user.email ?? ""} admin={isAdmin} nav={NAV}>{children}</AppShell>;
}
