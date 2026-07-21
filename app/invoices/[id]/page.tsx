"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useInvoice } from "@/hooks/useInvoice";
import { useUpdateInvoice } from "@/hooks/useUpdateInvoice";

export default function EditInvoicePage() {
  const params = useParams();
  const router = useRouter();

  const invoiceId = params.id as string;

  const { data, isLoading } = useInvoice(invoiceId);
  const { mutate, isPending } = useUpdateInvoice();

  const [form, setForm] = useState({
    issue_date: "",
    due_date: "",
    total_amount: "",
    status: "",
    notes: "",
  });

  useEffect(() => {
    if (data?.invoice) {
      setForm({
        issue_date: data.invoice.issue_date ?? "",
        due_date: data.invoice.due_date ?? "",
        total_amount: String(data.invoice.total_amount ?? ""),
        status: data.invoice.status ?? "",
        notes: data.invoice.notes ?? "",
      });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    mutate(
      {
        id: invoiceId,
        data: {
          ...form,
          total_amount: Number(form.total_amount),
        },
      },
      {
        onSuccess: () => {
          router.push("/invoices");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow">
        <h1 className="mb-6 text-3xl font-bold">Edit Invoice</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="date"
            name="issue_date"
            value={form.issue_date}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="date"
            name="due_date"
            value={form.due_date}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="number"
            name="total_amount"
            value={form.total_amount}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="pending">Pending</option>
            <option value="partially_paid">Partially Paid</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
          </select>

          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Updating..." : "Save Changes"}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}