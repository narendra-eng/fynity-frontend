import Cookies from "js-cookie";
import api from "@/lib/api";

// Get Company Settings
export const getCompanySettings = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/company-settings", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Create Company Settings
export const createCompanySettings = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post(
    "/company-settings",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Update Company Settings
export const updateCompanySettings = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.put(
    "/company-settings",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Delete Company Settings
export const deleteCompanySettings = async () => {
  const token = Cookies.get("token");

  const response = await api.delete(
    "/company-settings",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};