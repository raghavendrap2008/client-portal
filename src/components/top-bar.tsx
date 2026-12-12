import Link from "next/link";

export function TopBar({ email, admin }: { email: string; admin?: boolean }) {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-semibold">Client Portal{admin && <span className="ml-2 text-sm font-normal text-stone-500">Admin</span>}</Link>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-stone-600 sm:inline">{email}</span>
          <form action="/auth/signout" method="post"><button className="btn-ghost">Sign out</button></form>
        </div>
      </div>
    </header>
  );
}
