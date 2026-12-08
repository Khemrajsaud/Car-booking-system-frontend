import { useEffect, useState } from "react";
import { Edit, Trash2, Search, X, Loader2, CheckCircle2 } from "lucide-react";
import type { Car } from "@/types";
import { fetchAdminCars, updateCar, deleteCar } from "@/features/admin/api";
import { resolveCarImageUrl } from "@/utils/carImage";
import { Spinner, Button } from "@/components/ui";

type EditableCar = Partial<Car> & { car_id: string };

const Fleet = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingCar, setEditingCar] = useState<EditableCar | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchCars = () => {
    setLoading(true);
    fetchAdminCars()
      .then((r) => setCars(r))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this vehicle?")) return;
    try {
      await deleteCar(id);
      setCars((p) => p.filter((c) => c.car_id !== id));
    } catch {
      toastError("Delete failed");
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCar) return;
    setSaving(true);
    try {
      await updateCar(editingCar.car_id, editingCar);
      setEditingCar(null);
      fetchCars();
    } catch {
      toastError("Update failed");
    } finally {
      setSaving(false);
    }
  };

  const filtered = cars.filter((c) =>
    `${c.brand} ${c.model}`.toLowerCase().includes(search.toLowerCase())
  );

  const EDIT_FIELDS: { label: string; key: keyof Car }[] = [
    { label: "Brand", key: "brand" },
    { label: "Model", key: "model" },
    { label: "Type", key: "type" },
    { label: "Year", key: "year" },
    { label: "Fuel Type", key: "fuel_type" },
    { label: "Price/Day", key: "price_per_day" },
    { label: "Location", key: "location" },
  ];

  const toastError = (msg: string) => {
    // eslint-disable-next-line no-console
    console.error(msg);
  };

  return (
    <div className="bg-surface max-w-7xl mx-auto space-y-5 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text">
            Manage Fleet
          </h1>
          <p className="text-sm mt-1 text-text-muted">
            {cars.length} vehicles in inventory
          </p>
        </div>
        <div className="relative w-full md:w-64">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="text"
            placeholder="Search brand or model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-border outline-none focus:border-brand-500 text-sm w-full bg-surface"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border overflow-hidden bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-xs font-bold uppercase tracking-wider text-text-muted border-border bg-neutral-50">
                <th className="px-5 py-4">Vehicle</th>
                <th className="px-5 py-4 hidden md:table-cell">Type</th>
                <th className="px-5 py-4 hidden lg:table-cell">Fuel</th>
                <th className="px-5 py-4 hidden lg:table-cell">Location</th>
                <th className="px-5 py-4">Price/Day</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <Spinner size={28} className="animate-spin text-brand-600 mx-auto" />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-16 text-center text-sm text-text-muted"
                  >
                    No vehicles found
                  </td>
                </tr>
              ) : (
                filtered.map((car) => (
                  <tr
                    key={car.car_id}
                    className="transition-colors hover:bg-neutral-50"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveCarImageUrl(car.image ?? "")}
                          alt={car.model}
                          className="w-14 h-10 rounded-xl object-contain p-1 bg-neutral-100"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=100";
                          }}
                        />
                        <div>
                          <p className="text-sm font-bold text-text">
                            {car.brand} {car.model}
                          </p>
                          <p className="text-[10px] font-mono text-text-muted">
                            {car.car_id?.slice(0, 8)}...
                          </p>
                        </div>
                      </div>
                    </td>
                    <td
                      className="px-5 py-3 hidden md:table-cell text-sm text-text-muted"
                    >
                      {car.type}
                    </td>
                    <td
                      className="px-5 py-3 hidden lg:table-cell text-sm text-text-muted"
                    >
                      {car.fuel_type}
                    </td>
                    <td
                      className="px-5 py-3 hidden lg:table-cell text-sm text-text-muted max-w-[140px] truncate"
                    >
                      {car.location}
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-sm font-black text-brand-500">
                        Rs.{Number(car.price_per_day).toLocaleString()}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setEditingCar({ ...car })}
                          className="p-2 rounded-lg transition-all hover:bg-brand-50 text-text-muted hover:text-brand-600"
                        >
                          <Edit size={15} />
                        </button>
                        <button
                          onClick={() => handleDelete(car.car_id)}
                          className="p-2 rounded-lg transition-all hover:bg-red-50 text-text-muted hover:text-red-600"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editingCar && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl p-6 shadow-2xl bg-surface">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-black text-text">Edit Vehicle</h2>
              <button
                onClick={() => setEditingCar(null)}
                className="p-1.5 rounded-lg hover:bg-neutral-100 text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleUpdate} className="space-y-3">
              {EDIT_FIELDS.map(({ label, key }) => (
                <div key={key}>
                  <label
                    className="block text-xs font-bold uppercase tracking-wider mb-1 text-text-muted"
                  >
                    {label}
                  </label>
                  <input
                    value={String(editingCar[key] ?? "")}
                    onChange={(e) =>
                      setEditingCar({ ...editingCar, [key]: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-border outline-none focus:border-brand-500 text-sm font-medium text-text"
                  />
                </div>
              ))}
              <Button
                type="submit"
                disabled={saving}
                className="w-full mt-2 py-3"
              >
                {saving ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={16} />
                )}
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fleet;
