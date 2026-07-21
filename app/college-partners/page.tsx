"use client";

import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useDeleteCollegePartner } from "@/hooks/useDeleteCollegePartner";

import { useCollegePartners } from "@/hooks/useCollegePartners";

export default function CollegePartnersPage() {
  const { data, isLoading } = useCollegePartners();

  const { mutate: deletePartner } = useDeleteCollegePartner();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          Loading College Partners...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl rounded-2xl bg-white p-8 shadow">

        <div className="mb-6 flex items-center justify-between">

          <h1 className="text-3xl font-bold">
            College Partners
          </h1>

          <Link
            href="/college-partners/new"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            + Add Partner
          </Link>

        </div>

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">

              <th className="border p-3">College</th>
              <th className="border p-3">Contact Person</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Phone</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Actions</th>

            </tr>

          </thead>

          <tbody>

            {data?.college_partners?.map((partner: any) => (

              <tr key={partner.id}>

                <td className="border p-3">
                  {partner.name}
                </td>

                <td className="border p-3">
                  {partner.contact_person}
                </td>

                <td className="border p-3">
                  {partner.email}
                </td>

                <td className="border p-3">
                  {partner.phone}
                </td>

                <td className="border p-3">
                  {partner.status}
                </td>

                <td className="border p-3 space-x-3">

                  <Link
                    href={`/college-partners/${partner.id}`}
                    className="text-blue-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => {
                    if (confirm("Delete this college partner?")) {
                    deletePartner(partner.id);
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