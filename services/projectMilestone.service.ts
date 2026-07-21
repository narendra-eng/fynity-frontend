import Cookies from "js-cookie";
import api from "@/lib/api";

// Get All
export const getProjectMilestones = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/project-milestones", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Create
export const createProjectMilestone = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post(
    "/project-milestones",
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
export const getProjectMilestoneById = async (
  id: string
) => {
  const token = Cookies.get("token");

  const response = await api.get(
    `/project-milestones/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Update
export const updateProjectMilestone = async (
  id: string,
  data: any
) => {
  const token = Cookies.get("token");

  const response = await api.put(
    `/project-milestones/${id}`,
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
export const deleteProjectMilestone = async (
  id: string
) => {
  const token = Cookies.get("token");

  const response = await api.delete(
    `/project-milestones/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};