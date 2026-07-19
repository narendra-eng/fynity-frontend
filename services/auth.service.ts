import api from "@/lib/api";
import { LoginRequest, LoginResponse } from "@/types/auth";

export const login = async (
  data: LoginRequest
): Promise<LoginResponse> => {

  console.log("Sending:", data);

  const response = await api.post("/auth/login", data);

  console.log("Response:", response.data);

  return response.data;
};