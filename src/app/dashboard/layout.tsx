import { requireUser } from "@/lib/supabase";
import { AppShell, type NavItem } from "@/components/top-bar";
import { waLink } from "@/lib/studio";

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Home", icon: "layout" },
  { href: "/dashboard/progress", label: "Progress", icon: "list" },
  { href: "/dashboard/updates", label: "Updates", icon: "news" },
  { href: "/dashboard/website", label: "Website", icon: "globe" },
  { href: waLink("Hi, I have a question about my website project."), label: "Help", icon: "whatsapp", external: true },
];

export default async function ClientLayout({ children }: LayoutProps<"/dashboard">) {
  const { user, isAdmin } = await requireUser();
  return <AppShell email={user.email ?? ""} admin={isAdmin} nav={NAV}>{children}</AppShell>;
}
