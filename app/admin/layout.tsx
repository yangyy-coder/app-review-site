"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/apps", label: "Apps" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/categories", label: "Categories" },
];

export default function AdminLayout({ children }: Props) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px]">
        <aside className="w-72 border-r border-slate-200/80 bg-white/80 p-6 backdrop-blur">
          <div className="mb-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white shadow-sm">
              AR
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight">
              Admin Panel
            </h2>
            <p className="mt-1 text-sm text-slate-500">App Review System</p>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span
                    className={`mr-3 h-2 w-2 rounded-full transition ${
                      isActive
                        ? "bg-white"
                        : "bg-slate-300 group-hover:bg-slate-700"
                    }`}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-sm font-semibold text-slate-800">
              Project Status
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Admin, tracking, and event analytics are now connected.
            </p>
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-6 xl:p-8">
          <div className="mb-8 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur">
            <h1 className="text-3xl font-bold tracking-tight">
              App Review Admin
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage content, monitor events, and expand your project from one
              place.
            </p>
          </div>

          <div className="rounded-3xl border border-white/60 bg-white/80 p-4 md:p-6 shadow-sm backdrop-blur">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
