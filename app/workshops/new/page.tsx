"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useCreateWorkshop } from "@/hooks/useCreateWorkshop";

export default function NewWorkshopPage() {
  const router = useRouter();
  const { mutate, isPending } = useCreateWorkshop();

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    venue: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    mutate(form, {
      onSuccess: () => {
        router.push("/workshops");
      },
    });
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-6 text-3xl font-bold">
          Add Workshop
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="title"
            placeholder="Workshop Title"
            value={form.title}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="text"
            name="venue"
            placeholder="Venue"
            value={form.venue}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Creating..." : "Create Workshop"}
          </button>

        </form>
      </div>
    </DashboardLayout>
  );
}