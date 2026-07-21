"use client";

import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { useDocuments } from "@/hooks/useDocuments";
import { useDeleteDocument } from "@/hooks/useDeleteDocument";
import { downloadDocument } from "@/services/document.service";

export default function DocumentsPage() {
  const { data, isLoading } = useDocuments();
  const { mutate: deleteDoc } = useDeleteDocument();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">Loading...</div>
      </DashboardLayout>
    );
  }

  const handleDownload = async (id: string, fileName: string) => {
    const response = await downloadDocument(id);

    const url = window.URL.createObjectURL(response.data);

    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;

    document.body.appendChild(a);
    a.click();

    a.remove();
  };

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-7xl rounded-xl bg-white p-8 shadow">

        <div className="mb-6 flex items-center justify-between">

          <h1 className="text-3xl font-bold">
            Documents
          </h1>

          <Link
            href="/documents/new"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            + Upload Document
          </Link>

        </div>

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">
              <th className="border p-3">File Name</th>
              <th className="border p-3">Type</th>
              <th className="border p-3">Size</th>
              <th className="border p-3">Actions</th>
            </tr>

          </thead>

          <tbody>

            {data?.documents?.map((doc: any) => (

              <tr key={doc.id}>

                <td className="border p-3">
                  {doc.file_name}
                </td>

                <td className="border p-3">
                  {doc.file_type}
                </td>

                <td className="border p-3">
                  {(doc.file_size / 1024).toFixed(2)} KB
                </td>

                <td className="border p-3 space-x-3">

                  <button
                    onClick={() =>
                      handleDownload(doc.id, doc.file_name)
                    }
                    className="text-blue-600"
                  >
                    Download
                  </button>

                  <button
                    onClick={() => {
                      if (confirm("Delete document?")) {
                        deleteDoc(doc.id);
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