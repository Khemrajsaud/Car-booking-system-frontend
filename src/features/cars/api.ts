import API from "@/lib/axios";
import type { Car, CarWithSimilarity } from "@/types";

export const fetchCars = async (): Promise<Car[]> => {
  const res = await API.get<Car[]>("/admin/cars");
  return res.data;
};

export const fetchCarById = async (id: string): Promise<Car> => {
  const res = await API.get<Car>(`/admin/cars/${id}`);
  return res.data;
};

export const fetchRecommendations = async (
  carId: string
): Promise<CarWithSimilarity[]> => {
  const res = await API.get<CarWithSimilarity[]>(
    `/admin/cars/${carId}/recommendations`
  );
  return res.data;
};
