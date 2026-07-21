import Cookies from "js-cookie";
import api from "@/lib/api";

// Get All Payments
export const getPayments = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/payments", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Create Payment
export const createPayment = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post("/payments", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Get Payment By ID
export const getPaymentById = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.get(`/payments/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Update Payment
export const updatePayment = async (
  id: string,
  data: any
) => {
  const token = Cookies.get("token");

  const response = await api.put(
    `/payments/${id}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Delete Payment
export const deletePayment = async (
  id: string
) => {
  const token = Cookies.get("token");

  const response = await api.delete(
    `/payments/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};