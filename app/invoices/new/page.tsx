"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useClients } from "@/hooks/useClients";
import { useCreateInvoice } from "@/hooks/useCreateInvoice";

export default function NewInvoicePage() {
  const router = useRouter();

  const { data: clientsData } = useClients();

  const { mutate, isPending } = useCreateInvoice();

  const [form, setForm] = useState({
    client_id: "",
    invoice_number: "",
    issue_date: "",
    due_date: "",
    total_amount: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    mutate(
      {
        ...form,
        total_amount: Number(form.total_amount),
      },
      {
        onSuccess: () => {
          router.push("/invoices");
        },
      }
    );
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold">
          Add Invoice
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <select
            name="client_id"
            value={form.client_id}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="">
              Select Client
            </option>

            {clientsData?.clients?.map((client: any) => (
              <option
                key={client.id}
                value={client.id}
              >
                {client.company_name}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="invoice_number"
            placeholder="Invoice Number"
            value={form.invoice_number}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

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
            placeholder="Total Amount"
            value={form.total_amount}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="notes"
            placeholder="Notes"
            value={form.notes}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            rows={4}
          />

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Creating..." : "Create Invoice"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}