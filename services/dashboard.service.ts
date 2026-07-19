import Cookies from "js-cookie";
import api from "@/lib/api";

export const getDashboard = async () => {
  const token = Cookies.get("token");

  const response = await api.get("/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};