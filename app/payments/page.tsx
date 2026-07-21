"use client";

import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useDeletePayment } from "@/hooks/useDeletePayment";

import { usePayments } from "@/hooks/usePayments";

export default function PaymentsPage() {

  const { data, isLoading } = usePayments();

  const { mutate: deletePayment } = useDeletePayment();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading payments...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-7xl rounded-2xl bg-white p-8 shadow">

        <div className="mb-6 flex items-center justify-between">

          <h1 className="text-3xl font-bold">
            Payments
          </h1>

          <Link
            href="/payments/new"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            + Add Payment
          </Link>

        </div>

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">

              <th className="border p-3">Amount</th>
              <th className="border p-3">Payment Date</th>
              <th className="border p-3">Method</th>
              <th className="border p-3">Reference</th>
              <th className="border p-3">Actions</th>

            </tr>

          </thead>

          <tbody>

            {data?.payments?.map((payment: any) => (

              <tr key={payment.id}>

                <td className="border p-3">
                  ₹{payment.amount}
                </td>

                <td className="border p-3">
                  {payment.payment_date}
                </td>

                <td className="border p-3">
                  {payment.payment_method}
                </td>

                <td className="border p-3">
                  {payment.reference_number || "-"}
                </td>

                <td className="border p-3 space-x-3">

                  <Link
                    href={`/payments/${payment.id}`}
                    className="text-blue-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => {
                    if (confirm("Are you sure?")) {
                    deletePayment(payment.id);
                    }
                    }}
                    className="text-red-600"
                    >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}