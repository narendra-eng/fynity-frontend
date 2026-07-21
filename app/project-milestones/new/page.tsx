"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useClients } from "@/hooks/useClients";
import { useCreateProjectMilestone } from "@/hooks/useCreateProjectMilestone";

export default function NewProjectMilestonePage() {
  const router = useRouter();

  const { data: clientsData } = useClients();

  const { mutate, isPending } = useCreateProjectMilestone();

  const [form, setForm] = useState({
    client_id: "",
    title: "",
    description: "",
    due_date: "",
  });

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

    mutate(form, {
      onSuccess: () => {
        router.push("/project-milestones");
      },
    });
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold">
          Add Project Milestone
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
            name="title"
            placeholder="Milestone Title"
            value={form.title}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="description"
            placeholder="Description"
            rows={4}
            value={form.description}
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

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending
              ? "Creating..."
              : "Create Milestone"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}