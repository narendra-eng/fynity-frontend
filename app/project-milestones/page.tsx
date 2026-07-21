"use client";

import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { useProjectMilestones } from "@/hooks/useProjectMilestones";
import { useDeleteProjectMilestone } from "@/hooks/useDeleteProjectMilestone";

export default function ProjectMilestonesPage() {
  const { data, isLoading } = useProjectMilestones();
  const { mutate: deleteMilestone } = useDeleteProjectMilestone();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading Project Milestones...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl rounded-2xl bg-white p-8 shadow">

        <div className="mb-6 flex items-center justify-between">

          <h1 className="text-3xl font-bold">
            Project Milestones
          </h1>

          <Link
            href="/project-milestones/new"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            + Add Milestone
          </Link>

        </div>

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">

              <th className="border p-3">Title</th>
              <th className="border p-3">Client ID</th>
              <th className="border p-3">Due Date</th>
              <th className="border p-3">Progress</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Actions</th>

            </tr>

          </thead>

          <tbody>

            {data?.project_milestones?.map((milestone: any) => (

              <tr key={milestone.id}>

                <td className="border p-3">
                  {milestone.title}
                </td>

                <td className="border p-3">
                  {milestone.client_id}
                </td>

                <td className="border p-3">
                  {milestone.due_date}
                </td>

                <td className="border p-3">
                  {milestone.progress}%
                </td>

                <td className="border p-3">
                  {milestone.status}
                </td>

                <td className="border p-3 space-x-3">

                  <Link
                    href={`/project-milestones/${milestone.id}`}
                    className="text-blue-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => {
                      if (
                        confirm("Delete this milestone?")
                      ) {
                        deleteMilestone(milestone.id);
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