"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useInvoices } from "@/hooks/useInvoices";
import { useCreatePayment } from "@/hooks/useCreatePayment";

export default function NewPaymentPage() {

  const router = useRouter();

  const { data: invoicesData } = useInvoices();

  const { mutate, isPending } = useCreatePayment();

  const [form, setForm] = useState({
    invoice_id: "",
    amount: "",
    payment_date: "",
    payment_method: "",
    reference_number: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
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
        amount: Number(form.amount),
      },
      {
        onSuccess: () => {
          router.push("/payments");
        },
      }
    );

  };

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold">
          Add Payment
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <select
            name="invoice_id"
            value={form.invoice_id}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="">
              Select Invoice
            </option>

            {invoicesData?.invoices?.map((invoice: any) => (

              <option
                key={invoice.id}
                value={invoice.id}
              >
                {invoice.invoice_number}
              </option>

            ))}

          </select>

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="date"
            name="payment_date"
            value={form.payment_date}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <select
            name="payment_method"
            value={form.payment_method}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="">
              Select Method
            </option>

            <option value="Cash">
              Cash
            </option>

            <option value="UPI">
              UPI
            </option>

            <option value="Bank Transfer">
              Bank Transfer
            </option>

            <option value="Card">
              Card
            </option>

          </select>

          <input
            type="text"
            name="reference_number"
            placeholder="Reference Number"
            value={form.reference_number}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Notes"
            rows={4}
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Creating..." : "Create Payment"}
          </button>

        </form>

      </div>

    </DashboardLayout>
  );
}