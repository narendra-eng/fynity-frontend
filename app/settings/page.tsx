"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useCompanySettings } from "@/hooks/useCompanySettings";
import { useCreateCompanySettings } from "@/hooks/useCreateCompanySettings";
import { useUpdateCompanySettings } from "@/hooks/useUpdateCompanySettings";

export default function SettingsPage() {
  const { data } = useCompanySettings();

  const { mutate: createSettings, isPending: creating } =
    useCreateCompanySettings();

  const { mutate: updateSettings, isPending: updating } =
    useUpdateCompanySettings();

  const [exists, setExists] = useState(false);

  const [form, setForm] = useState({
    company_name: "",
    email: "",
    phone: "",
    website: "",
    logo_url: "",
    address: "",
  });

  const settings = data?.company_settings;

    useEffect(() => {
    if (!settings) return;

    setExists(true);

  setForm({
    company_name: settings.company_name || "",
    email: settings.email || "",
    phone: settings.phone || "",
    website: settings.website || "",
    logo_url: settings.logo_url || "",
    address: settings.address || "",
     });
  }, [settings]);
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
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

    if (exists) {
      updateSettings(form);
    } else {
      createSettings(form);
    }
  };

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow">

        <h1 className="mb-8 text-3xl font-bold">
          Company Settings
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          {/* Company */}

          <div>

            <h2 className="mb-4 text-xl font-semibold">
              Company Information
            </h2>

            <div className="space-y-4">

              <input
                name="company_name"
                placeholder="Company Name"
                value={form.company_name}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />

              <input
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />

            </div>

          </div>

          {/* Website */}

          <div>

            <h2 className="mb-4 text-xl font-semibold">
              Online Presence
            </h2>

            <div className="space-y-4">

              <input
                name="website"
                placeholder="Website"
                value={form.website}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />

              <input
                name="logo_url"
                placeholder="Logo URL"
                value={form.logo_url}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />

              {form.logo_url && (
                <img
                  src={form.logo_url}
                  alt="Company Logo"
                  className="h-24 w-24 rounded-lg border object-contain"
                />
              )}

            </div>

          </div>

          {/* Address */}

          <div>

            <h2 className="mb-4 text-xl font-semibold">
              Office Address
            </h2>

            <textarea
              rows={5}
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-lg border p-3"
            />

          </div>

          <button
            type="submit"
            disabled={creating || updating}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {creating || updating
              ? "Saving..."
              : exists
              ? "Save Changes"
              : "Create Settings"}
          </button>

        </form>

      </div>

    </DashboardLayout>
  );
}