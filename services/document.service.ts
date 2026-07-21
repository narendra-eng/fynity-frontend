import Cookies from "js-cookie";
import api from "@/lib/api";

// Get All Documents
export const getDocuments = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/documents", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Upload Document
export const uploadDocument = async (formData: FormData) => {
  const token = Cookies.get("token");

  const response = await api.post(
    "/documents/upload",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Download
export const downloadDocument = async (id: string) => {
  const token = Cookies.get("token");

  return api.get(
    `/documents/${id}/download`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      responseType: "blob",
    }
  );
};

// Delete
export const deleteDocument = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.delete(
    `/documents/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};