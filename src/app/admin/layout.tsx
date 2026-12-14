import { requireAdmin } from "@/lib/supabase";
import { AppShell, type NavItem } from "@/components/top-bar";

const NAV: NavItem[] = [
  { href: "/admin", label: "Home", icon: "layout" },
  { href: "/admin/clients", label: "Clients", icon: "users" },
  { href: "/admin/new", label: "New project", icon: "pen" },
  { href: "/admin/websites", label: "Websites", icon: "globe" },
  { href: "/admin/domains", label: "Domains", icon: "tag" },
];

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const { user } = await requireAdmin();
  return <AppShell email={user.email ?? ""} admin nav={NAV}>{children}</AppShell>;
}
