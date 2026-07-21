"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useClient } from "@/hooks/useClient";
import { useUpdateClient } from "@/hooks/useUpdateClient";

export default function EditClientPage() {

  const params = useParams();
  const router = useRouter();

  const clientId = params.id as string;

  const { data, isLoading } = useClient(clientId);

  const { mutate, isPending } = useUpdateClient();

  const [form, setForm] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    industry: "",
    status: "",
  });

  useEffect(() => {
  if (data?.client) {
    setForm({
      company_name: data.client.company_name || "",
      contact_person: data.client.contact_person || "",
      email: data.client.email || "",
      phone: data.client.phone || "",
      website: data.client.website || "",
      address: data.client.address || "",
      industry: data.client.industry || "",
      status: data.client.status || "",
    });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
    ) => {
    setForm({
     ...form,
    [e.target.name]: e.target.value,
    });
    };


   const handleSubmit = (
    e: React.FormEvent
    ) => {
    e.preventDefault();

    mutate(
    {
      id: clientId,
      data: form,
    },
    {
      onSuccess: () => {
        router.push("/clients");
      },
    }
    );
    };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow">

        <h1 className="text-4xl font-bold text-slate-800">
          Edit Client
        </h1>

        <p className="mt-2 mb-8 text-slate-500">
          Update client information.
        </p>

       <form onSubmit={handleSubmit} className="space-y-5">

    <input
    type="text"
    name="company_name"
    placeholder="Company Name"
    value={form.company_name}
    onChange={handleChange}
    className="w-full rounded-lg border p-3"
  />

  <input
    type="text"
    name="contact_person"
    placeholder="Contact Person"
    value={form.contact_person}
    onChange={handleChange}
    className="w-full rounded-lg border p-3"
  />

  <input
    type="email"
    name="email"
    placeholder="Email"
    value={form.email}
    onChange={handleChange}
    className="w-full rounded-lg border p-3"
  />

  <input
    type="text"
    name="phone"
    placeholder="Phone"
    value={form.phone}
    onChange={handleChange}
    className="w-full rounded-lg border p-3"
  />

  <button
    type="submit"
    disabled={isPending}
    className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
  >
    {isPending ? "Updating..." : "Save Changes"}
  </button>

</form>
      </div>
    </DashboardLayout>
  );
}