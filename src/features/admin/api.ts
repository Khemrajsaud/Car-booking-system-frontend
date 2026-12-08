import API from "@/lib/axios";
import type { Car, User } from "@/types";

export const fetchAdminCars = async (): Promise<Car[]> => {
  const res = await API.get<Car[]>("/admin/cars");
  return res.data;
};

export const addCar = async (formData: FormData): Promise<void> => {
  await API.post("/admin/cars", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const updateCar = async (id: string, payload: Partial<Car>): Promise<void> => {
  await API.put(`/admin/cars/${id}`, payload);
};

export const deleteCar = async (id: string): Promise<void> => {
  await API.delete(`/admin/cars/${id}`);
};

export const fetchUsers = async (): Promise<User[]> => {
  const res = await API.get<User[]>("/users");
  return res.data;
};
