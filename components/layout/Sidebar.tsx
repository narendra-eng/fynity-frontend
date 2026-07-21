"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Briefcase,
  UserCheck,
  FolderKanban,
  ClipboardList,
  Receipt,
  CreditCard,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Clients",
    href: "/clients",
    icon: Users,
  },
  {
    name: "College Partners",
    href: "/college-partners",
    icon: GraduationCap,
  },
  {
    name: "Workshops",
    href: "/workshops",
    icon: Briefcase,
  },
  {
    name: "Mentorship Students",
    href: "/mentorship-students",
    icon: UserCheck,
  },
  {
    name: "Project Milestones",
    href: "/project-milestones",
    icon: FolderKanban,
  },
  {
    name: "Project Updates",
    href: "/project-updates",
    icon: ClipboardList,
  },
  {
    name: "Invoices",
    href: "/invoices",
    icon: Receipt,
  },
  {
    name: "Payments",
    href: "/payments",
    icon: CreditCard,
  },
  {
    name: "Documents",
    href: "/documents",
    icon: FileText,
  },
  {
    name: "Company Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-80 flex-col border-r border-slate-200 bg-white shadow-xl">

      {/* Header */}

      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-700 p-6">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl font-bold text-blue-700 shadow-lg">
            FI
          </div>

          <div>

            <h1 className="text-xl font-bold tracking-wide text-white">
              Fynity Innovations
            </h1>

            <p className="mt-1 text-xs text-blue-100">
              Operations & Client Success Portal
            </p>

            <span className="mt-2 inline-block rounded-full bg-white/20 px-3 py-1 text-[10px] font-medium text-white">
              Version 1.0
            </span>

          </div>

        </div>

      </div>

      {/* Navigation */}

      <nav className="flex-1 overflow-y-auto px-5 py-6">

        <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-slate-400">
          Main Menu
        </p>

        <div className="space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300 ${
                  active
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                    : "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
                }`}
              >
                <Icon
                  size={20}
                  className="transition-transform duration-300 group-hover:scale-110"
                />

                <span className="font-medium">
                  {item.name}
                </span>
              </Link>
            );
          })}

        </div>

      </nav>

      {/* Footer */}

      <div className="border-t bg-slate-50 p-5">

        <div className="mb-4 rounded-2xl border bg-white p-4">

          <p className="text-xs uppercase tracking-wide text-slate-500">
            Logged In As
          </p>

          <h2 className="mt-1 font-semibold text-slate-800">
            Super Admin
          </h2>

          <p className="text-xs text-slate-500">
            Fynity Innovations
          </p>

        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500 py-3 font-medium text-white transition-all hover:bg-red-600">

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>
  );
}