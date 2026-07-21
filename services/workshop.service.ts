import Cookies from "js-cookie";
import api from "@/lib/api";

// Get All Workshops
export const getWorkshops = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/workshops", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Create Workshop
export const createWorkshop = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post("/workshops", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get Workshop By ID
export const getWorkshopById = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.get(`/workshops/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Update Workshop
export const updateWorkshop = async (
  id: string,
  data: any
) => {
  const token = Cookies.get("token");

  const response = await api.put(
    `/workshops/${id}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Delete Workshop
export const deleteWorkshop = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.delete(`/workshops/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};