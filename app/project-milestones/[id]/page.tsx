"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useClients } from "@/hooks/useClients";
import { useProjectMilestone } from "@/hooks/useProjectMilestone";
import { useUpdateProjectMilestone } from "@/hooks/useUpdateProjectMilestone";

export default function EditProjectMilestonePage() {
  const { id } = useParams();
  const router = useRouter();

  const { data: clientsData } = useClients();
  const { data, isLoading } = useProjectMilestone(id as string);
  const { mutate, isPending } = useUpdateProjectMilestone();

  const [form, setForm] = useState({
    client_id: "",
    title: "",
    description: "",
    due_date: "",
    status: "",
    progress: 0,
  });

  useEffect(() => {
    if (data?.project_milestone) {
      const milestone = data.project_milestone;

      setForm({
        client_id: milestone.client_id,
        title: milestone.title,
        description: milestone.description || "",
        due_date: milestone.due_date,
        status: milestone.status,
        progress: milestone.progress,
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
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "progress"
          ? Number(value)
          : value,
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
          router.push("/project-milestones");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold">
          Edit Project Milestone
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
            placeholder="Title"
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

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="pending">
              Pending
            </option>

            <option value="in_progress">
              In Progress
            </option>

            <option value="completed">
              Completed
            </option>
          </select>

          <div>

            <label className="mb-2 block font-medium">
              Progress ({form.progress}%)
            </label>

            <input
              type="range"
              name="progress"
              min="0"
              max="100"
              value={form.progress}
              onChange={handleChange}
              className="w-full"
            />

          </div>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending
              ? "Updating..."
              : "Update Milestone"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}