"use client";

import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { useProjectUpdates } from "@/hooks/useProjectUpdates";
import { useDeleteProjectUpdate } from "@/hooks/useDeleteProjectUpdate";

export default function ProjectUpdatesPage() {
  const { data, isLoading } = useProjectUpdates();

  const { mutate: deleteUpdate } =
    useDeleteProjectUpdate();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading Project Updates...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-7xl rounded-xl bg-white p-8 shadow">

        <div className="mb-6 flex items-center justify-between">

          <h1 className="text-3xl font-bold">
            Project Updates
          </h1>

          <Link
            href="/project-updates/new"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            + Add Update
          </Link>

        </div>

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">

              <th className="border p-3">
                Title
              </th>

              <th className="border p-3">
                Milestone ID
              </th>

              <th className="border p-3">
                Update Date
              </th>

              <th className="border p-3">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {data?.project_updates?.map(
              (update: any) => (

                <tr key={update.id}>

                  <td className="border p-3">
                    {update.title}
                  </td>

                  <td className="border p-3">
                    {update.milestone_id}
                  </td>

                  <td className="border p-3">
                    {update.update_date}
                  </td>

                  <td className="border p-3 space-x-3">

                    <Link
                      href={`/project-updates/${update.id}`}
                      className="text-blue-600"
                    >
                      Edit
                    </Link>

                    <button
                      className="text-red-600"
                      onClick={() => {
                        if (
                          confirm(
                            "Delete this project update?"
                          )
                        ) {
                          deleteUpdate(update.id);
                        }
                      }}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}