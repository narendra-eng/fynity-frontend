"use client";

import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { useWorkshops } from "@/hooks/useWorkshops";
import { useDeleteWorkshop } from "@/hooks/useDeleteWorkshop"; 

export default function WorkshopsPage() {
  const { data, isLoading } = useWorkshops();
  const { mutate: deleteWorkshop } = useDeleteWorkshop();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">Loading Workshops...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl rounded-2xl bg-white p-8 shadow">

        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            Workshops
          </h1>

          <Link
            href="/workshops/new"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            + Add Workshop
          </Link>
        </div>

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">
              <th className="border p-3">Title</th>
              <th className="border p-3">Date</th>
              <th className="border p-3">Venue</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Actions</th>
            </tr>

          </thead>

          <tbody>

            {data?.workshops?.map((workshop: any) => (

              <tr key={workshop.id}>

                <td className="border p-3">
                  {workshop.title}
                </td>

                <td className="border p-3">
                  {workshop.date}
                </td>

                <td className="border p-3">
                  {workshop.venue}
                </td>

                <td className="border p-3">
                  {workshop.status}
                </td>

                <td className="border p-3 space-x-3">

                  <Link
                    href={`/workshops/${workshop.id}`}
                    className="text-blue-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => {
                      if (confirm("Delete this workshop?")) {
                        deleteWorkshop(workshop.id);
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