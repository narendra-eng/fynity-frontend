"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useCreateClient } from "@/hooks/useCreateClient";

export default function NewClientPage() {
  const router = useRouter();
  const { mutate, isPending } = useCreateClient();

  const [form, setForm] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    industry: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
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
        router.push("/clients");
      },
    });
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            Add New Client
          </h1>

          <p className="mt-2 text-slate-500">
            Fill the client information below.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-8 shadow"
        >

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-medium">
                Company Name *
              </label>

              <input
                type="text"
                name="company_name"
                value={form.company_name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Contact Person *
              </label>

              <input
                type="text"
                name="contact_person"
                value={form.contact_person}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Email *
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Phone *
              </label>

              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Website
              </label>

              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Industry
              </label>

              <input
                type="text"
                name="industry"
                value={form.industry}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block font-medium">
                Address
              </label>

              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

          </div>

          <div className="mt-8 flex gap-4">

            <button
              type="button"
              onClick={() => router.push("/clients")}
              className="rounded-xl border border-gray-300 px-6 py-3 font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-gray-400"
            >
              {isPending ? "Saving..." : "Save Client"}
            </button>

          </div>

        </form>

      </div>
    </DashboardLayout>
  );
}