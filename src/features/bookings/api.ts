import API from "@/lib/axios";
import type {
  BookingWithDetails,
  BookingWithUserDetails,
  BookingStatus,
} from "@/types";

export const fetchUserBookings = async (
  userId: string
): Promise<BookingWithDetails[]> => {
  const res = await API.get<BookingWithDetails[]>(
    `/api/bookings/user/${userId}`
  );
  return res.data;
};

export const fetchAllBookings = async (): Promise<BookingWithUserDetails[]> => {
  const res = await API.get<BookingWithUserDetails[]>("/api/bookings/all");
  return res.data;
};

export const createBooking = async (payload: {
  car_id: string;
  start_date: string;
  end_date: string;
}): Promise<void> => {
  await API.post("/api/bookings", payload);
};

export const updateBookingStatus = async (
  bookingId: string,
  status: BookingStatus
): Promise<void> => {
  await API.patch(`/api/bookings/${bookingId}/status`, { status });
};
