"use client";

import { useState } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useClients } from "@/hooks/useClients";

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const { data, isLoading, isError } = useClients(1, 10, search);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <h1 className="text-2xl font-semibold">
            Loading Clients...
          </h1>
        </div>
      </DashboardLayout>
    );
  }

  if (isError || !data?.success) {
    return (
      <DashboardLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <h1 className="text-2xl font-semibold text-red-600">
            Failed to load clients.
          </h1>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-4xl font-bold text-slate-800">
              Clients
            </h1>

            <p className="mt-2 text-slate-500">
              Manage all your clients from one place.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
            type="text"
            placeholder="🔍 Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:w-72"
            />

            <Link href="/clients/new">
            <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
            + Add Client
            </button>
            </Link>

          </div>

        </div>

        {/* Clients Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <table className="w-full">

            <thead className="bg-slate-100">
              <tr className="text-left text-sm font-semibold uppercase tracking-wide text-slate-700">

                <th className="px-6 py-4">Company</th>

                <th className="px-6 py-4">Contact</th>

                <th className="px-6 py-4">Email</th>

                <th className="px-6 py-4">Phone</th>

                <th className="px-6 py-4">Status</th>

                <th className="px-6 py-4 text-center">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody>

              {data.clients.map((client: any) => (

                <tr
                  key={client.id}
                  className="border-t transition hover:bg-slate-50"
                >

                  <td className="px-6 py-4 font-medium text-slate-800">
                    {client.company_name}
                  </td>

                  <td className="px-6 py-4 text-slate-700">
                    {client.contact_person}
                  </td>

                  <td className="px-6 py-4 text-slate-700">
                    {client.email}
                  </td>

                  <td className="px-6 py-4 text-slate-700">
                    {client.phone}
                  </td>

                  <td className="px-6 py-4">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        client.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {client.status}
                    </span>

                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">

                      <Link href={`/clients/${client.id}`}>
                        <button className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-200">
                         ✏️ Edit
                        </button>
                       </Link>

                      <button className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200">
                        🗑 Delete
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </DashboardLayout>
  );
}