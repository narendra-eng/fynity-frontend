"use client";

import { useState, useRef, useEffect } from "react";
import {
  Bell,
  Search,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function Navbar() {

  const [profileOpen, setProfileOpen] = useState(false);
  const today = new Date();

  const greeting =
    today.getHours() < 12
      ? "Good Morning"
      : today.getHours() < 17
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-8 py-5 shadow-sm">

      <div className="flex items-center justify-between">

        {/* Left */}

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Fynity
          </h1>

          <p className="mt-1 text-slate-700">
            {greeting}, Super Admin 
          </p>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          {/* Search */}

          <div className="hidden items-center gap-2 rounded-xl border border-slate-700 bg-slate-50 px-4 py-2 lg:flex">

            <Search
              size={18}
              className="mt-1 text-slate-700"
            />

            <input
              type="text"
              placeholder="Search..."
              className="mt-1 text-slate-700"
            />

          </div>

          {/* Notification */}

          <button className="relative rounded-xl bg-slate-100 p-3 transition hover:bg-slate-200">

            <Bell
              size={20}
              className="text-slate-700"
            />

            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>

          </button>


         {/* Profile */}

          <div className="relative">

            <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 rounded-xl border border-slate-800 bg-white px-3 py-2 transition hover:shadow"
           >

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 font-bold text-white">
      N
            </div>

            <div className="hidden md:block">

              <p className="mt-1 text-slate-700">
              Super Admin
              </p>

              <p className="mt-1 text-slate-700">
              Fynity Innovations
              </p>

            </div>

            <ChevronDown size={18} />

            </button>
 
            {profileOpen && (

          <div className="absolute right-0 mt-2 w-56 rounded-xl border bg-white shadow-xl">

            <button className="block w-full px-4 py-3 text-left hover:bg-slate-800">
            👤 Profile
            </button>

            <button className="block w-full px-4 py-3 text-left hover:bg-slate-800">
            ⚙ Company Settings
            </button>

            <button className="block w-full px-4 py-3 text-left text-red-900 hover:bg-red-50">
            🚪 Logout
            </button>

          </div>

           )}

          </div>

        </div>

      </div>

    </header>
  );
}