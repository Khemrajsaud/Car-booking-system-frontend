import { useEffect, useState } from "react";
import { Search, Loader2, Calendar, Clock } from "lucide-react";
import toast from "react-hot-toast";
import type { BookingWithUserDetails, BookingStatus } from "@/types";
import { fetchAllBookings, updateBookingStatus } from "@/features/bookings/api";
import { resolveCarImageUrl } from "@/utils/carImage";
import { formatDate } from "@/lib/format";
import { BookingStatusBadge, Spinner } from "@/components/ui";

type FilterKey = "all" | BookingStatus;

const Bookings = () => {
  const [bookings, setBookings] = useState<BookingWithUserDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    fetchAllBookings()
      .then((r) => setBookings(r))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (bookingId: string, status: BookingStatus) => {
    setUpdating(bookingId);
    try {
      await updateBookingStatus(bookingId, status);
      setBookings((prev) =>
        prev.map((b) => (b.booking_id === bookingId ? { ...b, status } : b))
      );
      const messages: Partial<Record<BookingStatus, string>> = {
        confirmed: "✅ Booking confirmed!",
        cancelled: "❌ Booking cancelled.",
        completed: "🏁 Booking marked as completed!",
      };
      toast.success(messages[status] ?? "Status updated");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data
          ?.error ?? "Failed to update status";
      toast.error(msg);
    } finally {
      setUpdating(null);
    }
  };

  const counts: Record<FilterKey, number> = {
    all: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  const filtered = bookings.filter((b) => {
    const matchSearch = `${b.brand} ${b.model} ${b.user_name} ${b.user_email}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchFilter = filter === "all" || b.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="bg-surface max-w-7xl mx-auto space-y-5 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text">
            All Bookings
          </h1>
          <p className="text-sm mt-1 text-text-muted">
            {bookings.length} total · {counts.pending} pending
          </p>
        </div>
        <div className="relative w-full md:w-64">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="text"
            placeholder="Search car or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-border outline-none focus:border-brand-500 text-sm w-full bg-surface"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(Object.entries(counts) as [FilterKey, number][]).map(([key, count]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
              filter === key
                ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20"
                : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
            }`}
          >
            {key}
            <span
              className={`ml-1.5 px-1.5 py-0.5 rounded-md text-[10px] font-black ${
                filter === key
                  ? "bg-white/20"
                  : "bg-neutral-200"
              }`}
            >
              {count}
            </span>
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border overflow-hidden bg-surface">
        {loading ? (
          <div className="py-20 flex justify-center">
            <Spinner size={32} className="animate-spin text-brand-500" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-neutral-100">
              <Calendar size={24} className="text-text-muted" />
            </div>
            <p className="text-sm font-medium text-text-muted">No bookings found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-xs font-bold uppercase tracking-wider text-text-muted border-border bg-neutral-50">
                  <th className="px-5 py-4">Car</th>
                  <th className="px-5 py-4 hidden md:table-cell">Customer</th>
                  <th className="px-5 py-4 hidden lg:table-cell">Dates</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((b) => {
                  const isPending = b.status === "pending";
                  const isUpdating = updating === b.booking_id;
                  const start = formatDate(b.start_date);
                  const end = new Date(b.end_date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  });

                  return (
                    <tr
                      key={b.booking_id}
                      className="transition-colors hover:bg-neutral-50"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={resolveCarImageUrl(b.image)}
                            alt={b.model}
                            className="w-14 h-10 rounded-xl object-contain p-1 shrink-0 bg-neutral-100"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src =
                                "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=100";
                            }}
                          />
                          <div>
                            <p className="text-sm font-bold text-text">
                              {b.brand} {b.model}
                            </p>
                            <p className="text-[10px] text-text-muted">{b.type}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3 hidden md:table-cell">
                        <p className="text-sm font-semibold text-text">
                          {b.user_name}
                        </p>
                        <p className="text-xs text-text-muted">{b.user_email}</p>
                      </td>

                      <td className="px-5 py-3 hidden lg:table-cell">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-text-muted">
                          <Calendar size={12} className="text-brand-500 shrink-0" />
                          {start} → {end}
                        </div>
                      </td>

                      <td className="px-5 py-3">
                        <span className="text-sm font-black text-brand-500">
                          Rs.{Number(b.total_price).toLocaleString()}
                        </span>
                      </td>

                      <td className="px-5 py-3">
                        <BookingStatusBadge status={b.status as BookingStatus} />
                      </td>

                      <td className="px-5 py-3">
                        <div className="flex items-center justify-center gap-2">
                          {isPending ? (
                            <>
                              <button
                                onClick={() =>
                                  updateStatus(b.booking_id, "confirmed")
                                }
                                disabled={isUpdating}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-all active:scale-95"
                              >
                                {isUpdating ? (
                                  <Loader2 size={12} className="animate-spin" />
                                ) : (
                                  <Clock size={12} />
                                )}
                                Confirm
                              </button>
                              <button
                                onClick={() =>
                                  updateStatus(b.booking_id, "cancelled")
                                }
                                disabled={isUpdating}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500 disabled:opacity-50 text-red-500 hover:text-white text-xs font-bold rounded-lg transition-all active:scale-95 border border-red-500/20 hover:border-red-500"
                              >
                                {isUpdating ? (
                                  <Loader2 size={12} className="animate-spin" />
                                ) : (
                                  <Clock size={12} />
                                )}
                                Cancel
                              </button>
                            </>
                          ) : b.status === "confirmed" ? (
                            <button
                              onClick={() =>
                                updateStatus(b.booking_id, "completed")
                              }
                              disabled={isUpdating}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 hover:bg-blue-600 disabled:opacity-50 text-blue-500 hover:text-white text-xs font-bold rounded-lg transition-all active:scale-95 border border-blue-500/20 hover:border-blue-600"
                            >
                              {isUpdating ? (
                                <Loader2 size={12} className="animate-spin" />
                              ) : (
                                <Clock size={12} />
                              )}
                              Complete
                            </button>
                          ) : (
                            <span className="text-xs text-text-muted">—</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;
