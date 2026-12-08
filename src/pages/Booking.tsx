import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, MapPin, Car, Clock, ArrowRight, LogIn } from "lucide-react";
import type { BookingWithDetails } from "@/types";
import { fetchUserBookings } from "@/features/bookings/api";
import { getUser, getToken } from "@/lib/storage";
import { resolveCarImageUrl } from "@/utils/carImage";
import { formatDate, formatDays, formatPrice } from "@/lib/format";
import { BookingStatusBadge, Spinner, EmptyState, Button, Card } from "@/components/ui";
import { ROUTES } from "@/config/routes";

const BookingCard = ({ booking }: { booking: BookingWithDetails }) => {
  const days = formatDays(booking.start_date, booking.end_date);

  return (
    <Card className="border-border hover:border-brand-200 hover:shadow-lg transition-all">
      <div className="flex flex-col sm:flex-row">
        <div className="sm:w-48 h-40 sm:h-auto bg-neutral-50 shrink-0 overflow-hidden">
          <img
            src={resolveCarImageUrl(booking.image)}
            alt={booking.model}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&auto=format&fit=crop";
            }}
          />
        </div>

        <div className="flex-1 p-5 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-text tracking-tight">
                {booking.brand} <span className="text-brand-600">{booking.model}</span>
              </h3>
              <div className="flex items-center gap-1 mt-1">
                <MapPin size={12} className="text-text-muted" />
                <span className="text-xs text-text-muted">{booking.location}</span>
              </div>
            </div>
            <BookingStatusBadge status={booking.status} />
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-4">
            <div className="flex items-center gap-2 bg-neutral-50 rounded-xl px-3 py-2 border border-border">
              <Calendar size={14} className="text-brand-600" />
              <span className="text-xs font-semibold text-neutral-700">
                {formatDate(booking.start_date)} → {formatDate(booking.end_date)}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-neutral-50 rounded-xl px-3 py-2 border border-border">
              <Clock size={14} className="text-brand-600" />
              <span className="text-xs font-semibold text-neutral-700">
                {days} day{days !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="ml-auto text-right">
              <p className="text-[10px] text-text-muted font-medium uppercase tracking-wider">
                Total
              </p>
              <p className="text-lg font-black text-text">
                {formatPrice(booking.total_price)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

const Booking = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  const user = getUser();
  const token = getToken();

  useEffect(() => {
    if (!token || !user?.user_id) {
      setLoading(false);
      return;
    }
    fetchUserBookings(user.user_id)
      .then(setBookings)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!token || !user) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6">
        <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center mb-6">
          <LogIn size={28} className="text-neutral-400" />
        </div>
        <h2 className="text-2xl font-black text-text mb-2">
          Sign in to view bookings
        </h2>
        <p className="text-text-muted text-sm mb-8">
          You need to be logged in to see your bookings.
        </p>
        <Button onClick={() => navigate(ROUTES.login)}>
          Sign In <ArrowRight size={16} />
        </Button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center gap-3">
        <Spinner size={32} />
        <p className="text-text-muted text-sm">Loading your bookings...</p>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen">
      <div className="bg-neutral-900 pt-28 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-brand-400 text-xs font-bold uppercase tracking-widest mb-2">
            My Account
          </p>
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-4xl font-black text-white tracking-tight">
                My <span className="text-brand-400">Bookings</span>
              </h1>
              <p className="text-neutral-400 text-sm mt-1">
                Welcome back, {user.name}
              </p>
            </div>
            <span className="bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-xl">
              {bookings.length} booking{bookings.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {bookings.length === 0 ? (
          <EmptyState
            icon={<Car size={32} />}
            title="No bookings yet"
            description="You haven't booked any cars. Start exploring our fleet!"
            action={
              <Button onClick={() => navigate(ROUTES.cars)}>
                Browse Cars <ArrowRight size={16} />
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <BookingCard key={booking.booking_id} booking={booking} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
