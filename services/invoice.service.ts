import Cookies from "js-cookie";
import api from "@/lib/api";

// Get All Invoices
export const getInvoices = async (
  page = 1,
  limit = 10,
  search = "",
  sort = ""
) => {
  const token = Cookies.get("token");

  const response = await api.get("/invoices", {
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

// Create Invoice
export const createInvoice = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post("/invoices", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get Invoice By ID
export const getInvoiceById = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.get(`/invoices/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Update Invoice
export const updateInvoice = async (
  id: string,
  data: any
) => {
  const token = Cookies.get("token");

  const response = await api.put(
    `/invoices/${id}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Delete Invoice
export const deleteInvoice = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.delete(`/invoices/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};