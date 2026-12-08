import { useState, useEffect, useMemo, type ReactElement } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Fuel,
  Calendar,
  Car as CarIcon,
  Users,
  MapPin,
  ShieldCheck,
  Zap,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import type { Car } from "@/types";
import { fetchCarById } from "@/features/cars/api";
import { createBooking } from "@/features/bookings/api";
import { getUser } from "@/lib/storage";
import RecommendedCars from "@/components/RecommendedCars";
import { resolveCarImageUrl } from "@/utils/carImage";
import { formatPrice, formatDays } from "@/lib/format";
import { Spinner, Button } from "@/components/ui";
import { ROUTES } from "@/config/routes";

interface SpecBoxProps {
  icon: ReactElement;
  label: string;
  value: string | number;
}

const SpecBox = ({ icon, label, value }: SpecBoxProps) => (
  <div className="bg-neutral-50 border border-border rounded-2xl p-4 flex flex-col items-center gap-1.5">
    <div className="text-brand-600">{icon}</div>
    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
      {label}
    </p>
    <p className="text-sm font-black text-text">{value}</p>
  </div>
);

const CarDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [car, setCar] = useState<Car | null>(null);
  const [dates, setDates] = useState({ start: "", end: "" });
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetchCarById(id)
      .then(setCar)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const totalDays = useMemo(
    () => formatDays(dates.start, dates.end),
    [dates]
  );

  const handleBooking = async () => {
    if (!dates.start || !dates.end)
      return toast.error("Please select pickup and return dates");
    if (totalDays === 0)
      return toast.error("Return date must be after pickup date");

    const user = getUser();
    if (!user) return toast.error("Please login to continue");

    setBookingLoading(true);
    try {
      await createBooking({
        car_id: car!.car_id,
        start_date: dates.start,
        end_date: dates.end,
      });
      toast.success("Booking placed successfully!");
      setTimeout(() => navigate(ROUTES.booking), 1000);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data
          ?.error ?? "Booking failed";
      toast.error(msg);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[70vh] flex items-center justify-center">
        <Spinner size={36} />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <p className="text-neutral-500 text-lg">Car not found.</p>
        <button
          onClick={() => navigate(ROUTES.cars)}
          className="text-brand-600 font-bold hover:underline"
        >
          Back to Fleet
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-neutral-50 border-b border-border pt-24 pb-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center gap-2 text-sm">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-neutral-500 hover:text-brand-600 font-semibold transition-colors"
          >
            <ArrowLeft size={15} /> Back
          </button>
          <ChevronRight size={14} className="text-neutral-300" />
          <span className="text-neutral-400">{car.type}</span>
          <ChevronRight size={14} className="text-neutral-300" />
          <span className="text-text font-semibold">
            {car.brand} {car.model}
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative rounded-3xl overflow-hidden bg-neutral-50 border border-border group">
              <img
                src={resolveCarImageUrl(car.image)}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&auto=format&fit=crop";
                }}
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-brand-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase">
                  {car.type}
                </span>
                <span className="bg-white/90 backdrop-blur-sm text-neutral-700 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1">
                  <ShieldCheck size={12} className="text-brand-600" /> Verified
                </span>
              </div>
            </div>

            <div>
              <h1 className="text-4xl font-black text-text tracking-tight">
                {car.brand}{" "}
                <span className="text-brand-600">{car.model}</span>
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <MapPin size={14} className="text-neutral-400" />
                <span className="text-neutral-500 text-sm font-medium">
                  {car.location}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <SpecBox icon={<Fuel size={18} />} label="Fuel" value={car.fuel_type} />
              <SpecBox icon={<Calendar size={18} />} label="Year" value={car.year} />
              <SpecBox icon={<CarIcon size={18} />} label="Transmission" value="Auto" />
              <SpecBox icon={<Users size={18} />} label="Seats" value={car.seating_capacity} />
            </div>

            <div className="bg-neutral-50 rounded-2xl p-6 border border-border">
              <h3 className="font-black text-text mb-3 text-sm uppercase tracking-wider">
                About This Car
              </h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                {car.description ??
                  `${car.brand} ${car.model} — a premium ${car.type?.toLowerCase()} available for rent in ${car.location}.`}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                "Base Insurance",
                "24/7 Support",
                "Free Cancellation",
                "GPS Navigation",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-neutral-600 font-medium"
                >
                  <CheckCircle2 size={16} className="text-brand-600 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Booking Card */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-900 rounded-3xl p-7 text-white sticky top-28">
              <div className="flex justify-between items-start mb-6 pb-6 border-b border-white/10">
                <div>
                  <p className="text-brand-400 text-xs font-bold uppercase tracking-widest mb-1">
                    Daily Rate
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black">
                      {formatPrice(car.price_per_day)}
                    </span>
                    <span className="text-neutral-500 text-xs">/day</span>
                  </div>
                </div>
                <div className="bg-brand-600/20 p-3 rounded-2xl">
                  <Zap size={20} className="text-brand-400" fill="currentColor" />
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {(["Pickup Date", "Return Date"] as const).map((lbl, i) => (
                  <div key={lbl}>
                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">
                      {lbl}
                    </label>
                    <input
                      type="date"
                      onChange={(e) =>
                        setDates((d) =>
                          i === 0
                            ? { ...d, start: e.target.value }
                            : { ...d, end: e.target.value }
                        )
                      }
                      className="w-full bg-white/5 border border-neutral-700 rounded-xl px-4 py-3 text-white text-sm font-medium outline-none focus:border-brand-500 transition-colors cursor-pointer"
                    />
                  </div>
                ))}
              </div>

              {totalDays > 0 && (
                <div className="bg-white/5 rounded-xl p-4 mb-6 flex justify-between items-center">
                  <span className="text-neutral-400 text-sm">
                    {totalDays} day{totalDays > 1 ? "s" : ""}
                  </span>
                  <span className="text-white font-black text-lg">
                    {formatPrice(car.price_per_day * totalDays)}
                  </span>
                </div>
              )}

              <Button
                onClick={handleBooking}
                loading={bookingLoading}
                className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-wider"
              >
                Confirm Booking
              </Button>

              <p className="text-neutral-400 text-xs text-center mt-4">
                Free cancellation up to 24 hours before pickup
              </p>
            </div>
          </div>
        </div>
      </div>

      <RecommendedCars currentCarId={id ?? ""} />
    </div>
  );
};

export default CarDetails;
