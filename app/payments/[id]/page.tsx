"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { usePayment } from "@/hooks/usePayment";
import { useUpdatePayment } from "@/hooks/useUpdatePayment";

export default function EditPaymentPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data, isLoading } = usePayment(id as string);
  const { mutate, isPending } = useUpdatePayment();

  const [form, setForm] = useState({
    amount: "",
    payment_date: "",
    payment_method: "",
    reference_number: "",
    notes: "",
  });

  useEffect(() => {
    if (data?.payment) {
      setForm({
        amount: data.payment.amount.toString(),
        payment_date: data.payment.payment_date,
        payment_method: data.payment.payment_method,
        reference_number: data.payment.reference_number || "",
        notes: data.payment.notes || "",
      });
    }
  }, [data]);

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
        id: id as string,
        data: {
          ...form,
          amount: Number(form.amount),
        },
      },
      {
        onSuccess: () => {
          router.push("/payments");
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
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold">
          Edit Payment
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="date"
            name="payment_date"
            value={form.payment_date}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <select
            name="payment_method"
            value={form.payment_method}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Card">Card</option>
          </select>

          <input
            type="text"
            name="reference_number"
            value={form.reference_number}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <textarea
            name="notes"
            rows={4}
            value={form.notes}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Updating..." : "Update Payment"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}