import Cookies from "js-cookie";
import api from "@/lib/api";

// ----------------------
// Get All Clients
// ----------------------
export const getClients = async (
  page = 1,
  limit = 10,
  search = "",
  sort = ""
) => {
  const token = Cookies.get("token");

  const response = await api.get("/clients", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
      search,
      sort,
    },
  });

  return response.data;
};

// ----------------------
// Create Client
// ----------------------
export const createClient = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post("/clients", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// ----------------------
// Get Client By ID
// ----------------------
export const getClientById = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.get(`/clients/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// ----------------------
// Update Client
// ----------------------
export const updateClient = async (id: string, data: any) => {
  const token = Cookies.get("token");

  const response = await api.put(`/clients/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// ----------------------
// Delete Client
// ----------------------
export const deleteClient = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.delete(`/clients/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};