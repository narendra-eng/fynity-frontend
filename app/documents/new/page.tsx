"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import DashboardLayout from "@/components/layout/DashboardLayout";

import { useClients } from "@/hooks/useClients";
import { useCreateDocument } from "@/hooks/useCreateDocument";

export default function UploadDocumentPage() {
  const router = useRouter();

  const { data: clientsData } = useClients();
  const { mutate, isPending } = useCreateDocument();

  const [clientId, setClientId] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientId || !file) {
      alert("Please select client and file.");
      return;
    }

    const formData = new FormData();
    formData.append("client_id", clientId);
    formData.append("file", file);

    mutate(formData, {
      onSuccess: () => {
        router.push("/documents");
      },
    });
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold">
          Upload Document
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <select
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="w-full rounded-lg border p-3"
          >
            <option value="">Select Client</option>

            {clientsData?.clients?.map((client: any) => (
              <option key={client.id} value={client.id}>
                {client.company_name}
              </option>
            ))}
          </select>

          <input
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={(e) => {
              if (e.target.files?.length) {
                setFile(e.target.files[0]);
              }
            }}
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            {isPending ? "Uploading..." : "Upload"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}