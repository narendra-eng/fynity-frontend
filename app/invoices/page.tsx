"use client";

import { useState } from "react";
import Link from "next/link";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useDeleteInvoice } from "@/hooks/useDeleteInvoice";
import { useInvoices } from "@/hooks/useInvoices";

export default function InvoicesPage() {

  const [search, setSearch] = useState("");

  const { data, isLoading } = useInvoices(
    1,
    10,
    search,
    ""
  );

  const { mutate: deleteInvoice } = useDeleteInvoice();

  const handleDelete = (id: string) => {

    const ok = confirm(
      "Are you sure you want to delete this invoice?"
    );

    if (!ok) return;

    deleteInvoice(id);

  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading invoices...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-7xl rounded-2xl bg-white p-8 shadow">

        <div className="mb-6 flex items-center justify-between">

          <h1 className="text-3xl font-bold">
            Invoices
          </h1>

          <Link
            href="/invoices/new"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            + Add Invoice
          </Link>

        </div>

        {/* Search Box */}

        <div className="mb-6">

          <input
            type="text"
            placeholder="Search invoices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border p-3"
          />

        </div>

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">

              <th className="border p-3">
                Invoice No
              </th>

              <th className="border p-3">
                Issue Date
              </th>

              <th className="border p-3">
                Due Date
              </th>

              <th className="border p-3">
                Amount
              </th>

              <th className="border p-3">
                Status
              </th>

              <th className="border p-3">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {data?.invoices?.length ? (

              data.invoices.map((invoice: any) => (

                <tr key={invoice.id}>

                  <td className="border p-3">
                    {invoice.invoice_number}
                  </td>

                  <td className="border p-3">
                    {invoice.issue_date}
                  </td>

                  <td className="border p-3">
                    {invoice.due_date}
                  </td>

                  <td className="border p-3">
                    ₹{invoice.total_amount}
                  </td>

                  <td className="border p-3">

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium
                        ${
                          invoice.status === "paid"
                            ? "bg-green-100 text-green-700"
                            : invoice.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : invoice.status === "overdue"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                    >
                      {invoice.status}
                    </span>

                  </td>

                  <td className="border p-3 space-x-3">

                    <Link
                      href={`/invoices/${invoice.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(invoice.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={6}
                  className="p-6 text-center text-gray-500"
                >
                  No invoices found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}