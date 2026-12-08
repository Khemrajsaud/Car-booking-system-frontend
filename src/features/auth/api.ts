import API from "@/lib/axios";
import type { LoginResponse } from "@/types";

export const loginApi = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const res = await API.post<LoginResponse>("/api/auth/login", {
    email,
    password,
  });
  return res.data;
};

export const signupApi = async (payload: {
  name: string;
  email: string;
  password: string;
  phone: string;
}): Promise<void> => {
  await API.post("/api/auth/signup", payload);
};
