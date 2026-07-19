"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useDashboard } from "@/hooks/useDashboard";

export default function DashboardPage() {
  const { data, isLoading, isError } = useDashboard();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <h1 className="text-2xl font-semibold">Loading Dashboard...</h1>
        </div>
      </DashboardLayout>
    );
  }

  if (isError || !data?.success) {
    return (
      <DashboardLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <h1 className="text-2xl font-semibold text-red-600">
            Failed to load dashboard.
          </h1>
        </div>
      </DashboardLayout>
    );
  }

  const dashboard = data.dashboard;

  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Welcome back 👋 Here's your business overview.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-2xl bg-white p-6 shadow">
            <p className="text-slate-500">Total Clients</p>
            <h2 className="mt-3 text-4xl font-bold text-blue-600">
              {dashboard.total_clients}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <p className="text-slate-500">Workshops</p>
            <h2 className="mt-3 text-4xl font-bold text-green-600">
              {dashboard.total_workshops}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <p className="text-slate-500">Revenue</p>
            <h2 className="mt-3 text-4xl font-bold text-purple-600">
              ₹{dashboard.total_revenue.toLocaleString()}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <p className="text-slate-500">Pending Invoices</p>
            <h2 className="mt-3 text-4xl font-bold text-red-600">
              {dashboard.pending_invoices}
            </h2>
          </div>

        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          <div className="rounded-2xl bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-bold">
              Revenue Summary
            </h2>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Total Revenue</span>
                <span className="font-bold">
                  ₹{dashboard.total_revenue.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Total Received</span>
                <span className="font-bold text-green-600">
                  ₹{dashboard.total_received.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Outstanding</span>
                <span className="font-bold text-red-600">
                  ₹{dashboard.outstanding_amount.toLocaleString()}
                </span>
              </div>

            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-bold">
              Invoice Summary
            </h2>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Total Invoices</span>
                <span>{dashboard.total_invoices}</span>
              </div>

              <div className="flex justify-between">
                <span>Paid</span>
                <span className="text-green-600">
                  {dashboard.paid_invoices}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Partial</span>
                <span className="text-yellow-600">
                  {dashboard.partially_paid_invoices}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Pending</span>
                <span className="text-red-600">
                  {dashboard.pending_invoices}
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}