import Cookies from "js-cookie";
import api from "@/lib/api";

// Get All
export const getProjectUpdates = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/project-updates", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Create
export const createProjectUpdate = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post(
    "/project-updates",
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
export const getProjectUpdateById = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.get(
    `/project-updates/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Update
export const updateProjectUpdate = async (
  id: string,
  data: any
) => {
  const token = Cookies.get("token");

  const response = await api.put(
    `/project-updates/${id}`,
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
export const deleteProjectUpdate = async (id: string) => {
  const token = Cookies.get("token");

  const response = await api.delete(
    `/project-updates/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};