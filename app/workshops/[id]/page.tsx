"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useWorkshop } from "@/hooks/useWorkshop";
import { useUpdateWorkshop } from "@/hooks/useUpdateWorkshop";

export default function EditWorkshopPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data, isLoading } = useWorkshop(id as string);
  const { mutate, isPending } = useUpdateWorkshop();

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    venue: "",
    status: "",
  });

  useEffect(() => {
    if (data?.workshop) {
      setForm({
        title: data.workshop.title || "",
        description: data.workshop.description || "",
        date: data.workshop.date || "",
        venue: data.workshop.venue || "",
        status: data.workshop.status || "upcoming",
      });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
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
        data: form,
      },
      {
        onSuccess: () => {
          router.push("/workshops");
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
          Edit Workshop
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="description"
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
            value={form.venue}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="upcoming">Upcoming</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Updating..." : "Update Workshop"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}