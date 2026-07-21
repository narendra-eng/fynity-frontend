import Cookies from "js-cookie";
import api from "@/lib/api";

// Get All
export const getMentorshipStudents = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/mentorship-students", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Create
export const createMentorshipStudent = async (data: any) => {
  const token = Cookies.get("token");

  const response = await api.post(
    "/mentorship-students",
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
export const getMentorshipStudentById = async (
  id: string
) => {
  const token = Cookies.get("token");

  const response = await api.get(
    `/mentorship-students/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Update
export const updateMentorshipStudent = async (
  id: string,
  data: any
) => {
  const token = Cookies.get("token");

  const response = await api.put(
    `/mentorship-students/${id}`,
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
export const deleteMentorshipStudent = async (
  id: string
) => {
  const token = Cookies.get("token");

  const response = await api.delete(
    `/mentorship-students/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};