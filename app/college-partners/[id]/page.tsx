"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useCollegePartner } from "@/hooks/useCollegePartner";
import { useUpdateCollegePartner } from "@/hooks/useUpdateCollegePartner";

export default function EditCollegePartnerPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data, isLoading } = useCollegePartner(id as string);
  const { mutate, isPending } = useUpdateCollegePartner();

  const [form, setForm] = useState({
    name: "",
    contact_person: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    status: "",
  });

  useEffect(() => {
    if (data?.college_partner) {
      setForm({
        name: data.college_partner.name,
        contact_person: data.college_partner.contact_person,
        email: data.college_partner.email,
        phone: data.college_partner.phone,
        website: data.college_partner.website || "",
        address: data.college_partner.address || "",
        status: data.college_partner.status,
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
          router.push("/college-partners");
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
          Edit College Partner
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            name="contact_person"
            value={form.contact_person}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <textarea
            name="address"
            rows={4}
            value={form.address}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Updating..." : "Update Partner"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}