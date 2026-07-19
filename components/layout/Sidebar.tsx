"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Briefcase,
  Receipt,
  CreditCard,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

const menus = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    name: "Clients",
    icon: Users,
    href: "/clients",
  },
  {
    name: "College Partners",
    icon: GraduationCap,
    href: "/college-partners",
  },
  {
    name: "Workshops",
    icon: Briefcase,
    href: "/workshops",
  },
  {
    name: "Invoices",
    icon: Receipt,
    href: "/invoices",
  },
  {
    name: "Payments",
    icon: CreditCard,
    href: "/payments",
  },
  {
    name: "Documents",
    icon: FileText,
    href: "/documents",
  },
  {
    name: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-200 bg-white">

      <div className="border-b p-6">
        <h1 className="text-3xl font-bold text-blue-700">
          Fynity
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Operations Portal
        </p>
      </div>

      <nav className="flex-1 space-y-2 p-4">

        {menus.map((item) => {

          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-700 transition-all hover:bg-blue-50 hover:text-blue-700"
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.name}
              </span>
            </Link>
          );

        })}

      </nav>

      <div className="border-t p-4">

        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-600 transition hover:bg-red-50">

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </aside>
  );
}