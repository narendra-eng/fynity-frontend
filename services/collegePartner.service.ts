import Cookies from "js-cookie";
import api from "@/lib/api";

// Get All
export const getCollegePartners = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/college-partners", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Create
export const createCollegePartner = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post(
    "/college-partners",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Get By Id
export const getCollegePartnerById = async (
  id: string
) => {
  const token = Cookies.get("token");

  const response = await api.get(
    `/college-partners/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Update
export const updateCollegePartner = async (
  id: string,
  data: any
) => {
  const token = Cookies.get("token");

  const response = await api.put(
    `/college-partners/${id}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Delete
export const deleteCollegePartner = async (
  id: string
) => {
  const token = Cookies.get("token");

  const response = await api.delete(
    `/college-partners/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};