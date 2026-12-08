import { useState, useEffect } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import {
  Calendar,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import type { Car } from "@/types";
import { fetchCarById } from "@/features/cars/api";
import { createBooking } from "@/features/bookings/api";
import { getUser } from "@/lib/storage";
import { resolveCarImageUrl } from "@/utils/carImage";
import { Button, Spinner } from "@/components/ui";
import { ROUTES } from "@/config/routes";

const BookingPage = () => {
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [car, setCar] = useState<Car | null>(
    (location.state as { car?: Car } | null)?.car ?? null
  );
  const [dates, setDates] = useState({ start: "", end: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!car && id) {
      fetchCarById(id)
        .then((carData) => setCar(carData ?? null))
        .catch(() =>
          setError("Failed to load vehicle details. Please go back and try again.")
        );
    }
  }, [id, car]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const user = getUser();
      const userId = user?.user_id ?? user?.id;
      if (!userId) throw new Error("Please login to continue.");

      await createBooking({
        car_id: car!.car_id,
        start_date: dates.start,
        end_date: dates.end,
      });
      setSuccess(true);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } }; message?: string })
          ?.response?.data?.error ??
        (err as { message?: string })?.message ??
        "Booking failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!car && !error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-text-muted">
        <Spinner size={48} className="animate-spin text-brand-600" />
        <p className="mt-4 font-black uppercase tracking-widest text-xs text-text">
          Syncing Vehicle Data...
        </p>
      </div>
    );
  }

  if (error && !car) {
    return (
      <div className="max-w-md mx-auto p-10 bg-surface border border-border rounded-[32px] text-center shadow-xl">
        <AlertCircle className="mx-auto text-danger mb-4" size={48} />
        <p className="text-text font-black uppercase italic mb-6">{error}</p>
        <button
          onClick={() => navigate(ROUTES.cars)}
          className="w-full py-4 bg-neutral-900 text-white rounded-2xl font-bold uppercase text-xs tracking-widest"
        >
          Back to Fleet
        </button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="max-w-xl mx-auto mt-10 text-center p-12 bg-brand-50 rounded-[48px] border border-brand-100 shadow-2xl shadow-brand-200/50">
        <div className="w-20 h-20 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-brand-200">
          <CheckCircle className="text-white" size={40} />
        </div>
        <h2 className="text-5xl font-black uppercase italic tracking-tighter text-text leading-none">
          Ride <span className="text-brand-600">Reserved!</span>
        </h2>
        <p className="text-text-muted mt-6 font-medium text-lg leading-relaxed px-4">
          Your booking for the{" "}
          <span className="text-text font-bold">
            {car?.brand} {car?.model}
          </span>{" "}
          has been received. Check your dashboard for confirmation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate(ROUTES.booking)}
            className="flex-1"
          >
            My Bookings
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => navigate(ROUTES.cars)}
            className="flex-1"
          >
            Book Another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 lg:py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-text-muted font-bold uppercase text-[10px] tracking-widest mb-8 hover:text-brand-600 transition-colors"
      >
        <ArrowLeft size={16} /> Back to Search
      </button>

      <div className="bg-surface rounded-[56px] shadow-2xl shadow-neutral-200/50 overflow-hidden flex flex-col lg:flex-row border border-border">
        <div className="lg:w-1/2 bg-neutral-900 p-12 text-white relative flex flex-col justify-between overflow-hidden">
          <div className="relative z-10">
            <div className="inline-block px-4 py-1.5 bg-brand-600/20 border border-brand-500/30 rounded-full mb-6">
              <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest">
                Premium Selection
              </p>
            </div>
            <h3 className="text-5xl font-black uppercase tracking-tighter italic leading-none mb-2">
              {car?.brand}
              <br />
              <span className="text-brand-500">{car?.model}</span>
            </h3>
            <div className="flex items-center gap-4 text-neutral-400 font-bold uppercase text-[10px] tracking-widest">
              <span>{car?.type}</span>
              <span className="w-1 h-1 bg-neutral-700 rounded-full" />
              <span>{car?.fuel_type}</span>
            </div>
          </div>

          <div className="relative z-10 py-12">
            <img
              src={resolveCarImageUrl(car?.image ?? "")}
              alt={car?.model ?? "car"}
              className="w-full h-64 object-contain drop-shadow-[0_20px_50px_rgba(16,185,129,0.3)] transform -rotate-3"
            />
          </div>

          <div className="relative z-10 pt-8 border-t border-white/10 flex justify-between items-end">
            <div>
              <p className="text-neutral-400 text-[10px] font-black uppercase tracking-widest mb-1">
                Total Daily Rate
              </p>
              <p className="text-4xl font-black italic">
                Rs. {car?.price_per_day}
              </p>
            </div>
            <div className="text-right">
              <p className="text-neutral-400 text-[10px] font-black uppercase tracking-widest mb-1">
                Year
              </p>
              <p className="text-xl font-bold">{car?.year}</p>
            </div>
          </div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-600/20 rounded-full blur-[100px]" />
        </div>

        <form
          onSubmit={handleBooking}
          className="lg:w-1/2 p-12 lg:p-20 space-y-10 bg-surface"
        >
          <div>
            <h2 className="text-3xl font-black uppercase italic tracking-tighter text-text">
              Confirm your <span className="text-brand-600">Dates</span>
            </h2>
            <p className="text-text-muted font-medium mt-2">
              Reservations are held for 24 hours. No immediate payment needed.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-3 p-5 bg-red-50 text-red-600 rounded-[24px] text-xs font-bold border border-red-100 animate-pulse">
              <AlertCircle size={20} /> {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest ml-2 text-text-muted">
                Pick-up Date
              </label>
              <input
                type="date"
                required
                className="w-full p-5 bg-neutral-50 border border-neutral-200 rounded-[24px] outline-none focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/5 transition-all font-bold text-text"
                onChange={(e) =>
                  setDates({ ...dates, start: e.target.value })
                }
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest ml-2 text-text-muted">
                Return Date
              </label>
              <input
                type="date"
                required
                className="w-full p-5 bg-neutral-50 border border-neutral-200 rounded-[24px] outline-none focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/5 transition-all font-bold text-text"
                onChange={(e) =>
                  setDates({ ...dates, end: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-6">
            <Button
              type="submit"
              disabled={loading}
              className="w-full py-6 rounded-[28px] font-black uppercase tracking-widest hover:shadow-2xl hover:shadow-brand-200 transition-all flex items-center justify-center gap-3"
            >
              {loading ? (
                <Calendar className="animate-spin" size={24} />
              ) : (
                <>
                  <Calendar size={22} className="group-hover:scale-110 transition-transform" />
                  Confirm Reservation
                </>
              )}
            </Button>

            <div className="flex items-center justify-center gap-6 opacity-40">
              <span className="text-[9px] font-black uppercase tracking-widest text-text-muted">
                Secure Checkout
              </span>
              <span className="w-1.5 h-1.5 bg-neutral-300 rounded-full" />
              <span className="text-[9px] font-black uppercase tracking-widest text-text-muted">
                24/7 Support
              </span>
              <span className="w-1.5 h-1.5 bg-neutral-300 rounded-full" />
              <span className="text-[9px] font-black uppercase tracking-widest text-text-muted">
                Free Cancellation
              </span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
