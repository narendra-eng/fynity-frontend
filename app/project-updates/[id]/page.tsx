"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useProjectMilestones } from "@/hooks/useProjectMilestones";
import { useProjectUpdate } from "@/hooks/useProjectUpdate";
import { useUpdateProjectUpdate } from "@/hooks/useUpdateProjectUpdate";

export default function EditProjectUpdatePage() {
  const { id } = useParams();
  const router = useRouter();

  const { data: milestonesData } = useProjectMilestones();
  const { data, isLoading } = useProjectUpdate(id as string);
  const { mutate, isPending } = useUpdateProjectUpdate();

  const [form, setForm] = useState({
    milestone_id: "",
    title: "",
    description: "",
    update_date: "",
  });

  useEffect(() => {
    if (data?.project_update) {
      const update = data.project_update;

      setForm({
        milestone_id: update.milestone_id,
        title: update.title,
        description: update.description,
        update_date: update.update_date,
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
          router.push("/project-updates");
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
          Edit Project Update
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <select
            name="milestone_id"
            value={form.milestone_id}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option value="">
              Select Milestone
            </option>

            {milestonesData?.project_milestones?.map(
              (milestone: any) => (
                <option
                  key={milestone.id}
                  value={milestone.id}
                >
                  {milestone.title}
                </option>
              )
            )}
          </select>

          <input
            type="text"
            name="title"
            placeholder="Update Title"
            value={form.title}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="description"
            placeholder="Description"
            rows={5}
            value={form.description}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="date"
            name="update_date"
            value={form.update_date}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending
              ? "Updating..."
              : "Update Project Update"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}