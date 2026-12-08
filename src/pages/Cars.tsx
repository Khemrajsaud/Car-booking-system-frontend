import { useEffect, useState, useMemo, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import type { Car } from "@/types";
import { fetchCars } from "@/features/cars/api";
import { resolveCarImageUrl } from "@/utils/carImage";
import { Button, Card, EmptyState, SearchInput, Spinner } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { CAR_TYPES, FUEL_TYPES } from "@/config/constants";

const PAGE_SIZE = 20;

interface CarCardProps {
  car: Car;
  onClick: () => void;
}

const CarCard = ({ car, onClick }: CarCardProps) => (
  <div
    onClick={onClick}
    className="cursor-pointer"
  >
    <Card
      className="border border-border hover:border-brand-500 hover:shadow-lg hover:shadow-brand-500/20 transition-all duration-300"
    >
    <div className="relative h-44 bg-surface-muted flex items-center justify-center p-3 overflow-hidden">
      <img
        src={resolveCarImageUrl(car.image)}
        alt={`${car.brand} ${car.model}`}
        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src =
            "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&auto=format&fit=crop";
        }}
      />
      <div className="absolute top-3 left-3">
        <span className="bg-text/90 backdrop-blur-sm text-surface text-xs font-black px-3 py-1.5 rounded-lg">
          Rs. {car.price_per_day?.toLocaleString()}
          <span className="text-brand-500 text-[10px] ml-1">/day</span>
        </span>
      </div>
      <div className="absolute top-3 right-3">
        <span className="bg-brand-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase">
          {car.type}
        </span>
      </div>
    </div>

    <div className="p-4">
      <h3 className="text-base font-black text-text tracking-tight leading-tight">
        {car.brand} <span className="text-brand-600">{car.model}</span>
      </h3>
      <div className="flex items-center gap-1 mt-1 mb-3">
        <span className="text-text-muted text-xs">{car.location}</span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 mb-4">
        <span className="bg-surface-muted border border-border rounded-lg py-1.5 flex items-center justify-center gap-1 text-[9px] font-bold text-text-muted">
          {car.fuel_type}
        </span>
        <span className="bg-surface-muted border border-border rounded-lg py-1.5 flex items-center justify-center gap-1 text-[9px] font-bold text-text-muted">
          {car.year}
        </span>
        <span className="bg-surface-muted border border-border rounded-lg py-1.5 flex items-center justify-center gap-1 text-[9px] font-bold text-text-muted">
          {`${car.seating_capacity}s`}
        </span>
      </div>

      <Button variant="secondary" size="sm" className="w-full text-[10px] uppercase tracking-widest">
        View Details <ArrowRight size={13} />
      </Button>
    </div>
  </Card>
  </div>
);

const Cars = () => {
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [fuelFilter, setFuelFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState(searchParams.get("type") ?? "");

  useEffect(() => {
    fetchCars()
      .then((res) => {
        const seen = new Set<string>();
        const unique: Car[] = [];
        const rest: Car[] = [];
        for (const car of res) {
          const key = `${car.brand}-${car.model}`.toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            unique.push(car);
          } else {
            rest.push(car);
          }
        }
        setAllCars([...unique, ...rest]);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () =>
      allCars.filter((car) => {
        const q = search.toLowerCase();
        const matchSearch =
          !q ||
          car.brand?.toLowerCase().includes(q) ||
          car.model?.toLowerCase().includes(q) ||
          car.type?.toLowerCase().includes(q) ||
          car.location?.toLowerCase().includes(q);
        const matchFuel =
          fuelFilter === "All" ||
          car.fuel_type?.toLowerCase() === fuelFilter.toLowerCase();
        const matchType =
          typeFilter === "All" ||
          typeFilter === "" ||
          car.type?.toLowerCase() === typeFilter.toLowerCase();
        return matchSearch && matchFuel && matchType;
      }),
    [allCars, search, fuelFilter, typeFilter]
  );

  const prevFilters = useRef({ search, fuelFilter, typeFilter });
  useEffect(() => {
    const prev = prevFilters.current;
    if (
      prev.search !== search ||
      prev.fuelFilter !== fuelFilter ||
      prev.typeFilter !== typeFilter
    ) {
      setVisibleCount(PAGE_SIZE);
      prevFilters.current = { search, fuelFilter, typeFilter };
    }
  }, [search, fuelFilter, typeFilter]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const hasFilters =
    search ||
    fuelFilter !== "All" ||
    (typeFilter !== "All" && typeFilter !== "");

  const clearFilters = () => {
    setSearch("");
    setFuelFilter("All");
    setTypeFilter("All");
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <Spinner size={36} />
        <p className="mt-4 text-text-muted text-sm font-medium">Loading fleet...</p>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen">
      <div className="bg-neutral-900 pt-28 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-brand-500 text-xs font-bold uppercase tracking-widest mb-2">
            Our Fleet
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
              {filtered.length}{" "}
              <span className="text-brand-400">Cars</span> Available
            </h1>
            <div className="relative w-full md:w-72">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search brand, model, location..."
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider mr-1">
              Type:
            </span>
            {CAR_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  typeFilter === t
                    ? "bg-brand-600 text-white"
                    : "bg-surface-muted border border-border text-text-muted hover:bg-border"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider mr-1">
              Fuel:
            </span>
            {FUEL_TYPES.map((f) => (
              <button
                key={f}
                onClick={() => setFuelFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  fuelFilter === f
                    ? "bg-brand-600 text-white"
                    : "bg-surface-muted border border-border text-text-muted hover:bg-border"
                }`}
              >
                {f}
              </button>
            ))}
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs font-bold text-danger hover:text-red-600 ml-2"
              >
                <X size={13} /> Clear
              </button>
            )}
          </div>
        </div>

        {filtered.length > 0 && (
          <p className="text-xs text-text-muted font-medium mb-6">
            Showing{" "}
            <span className="text-text font-bold">{visible.length}</span> of{" "}
            <span className="text-text font-bold">{filtered.length}</span>{" "}
            cars
          </p>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon="🚫"
            title="No cars match your search."
            description="Try adjusting your filters or browse the full fleet."
            action={
              <Button onClick={clearFilters}>Clear filters</Button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {visible.map((car) => (
                <CarCard
                  key={car.car_id}
                  car={car}
                  onClick={() => navigate(ROUTES.carDetails(car.car_id))}
                />
              ))}
            </div>

            {hasMore && (
              <div className="flex flex-col items-center mt-12 gap-2">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="flex items-center gap-2"
                >
                  <ChevronDown size={18} />
                  Load More Cars
                </Button>
                <p className="text-xs text-text-muted">
                  {filtered.length - visibleCount} more cars remaining
                </p>
              </div>
            )}

            {!hasMore && filtered.length > PAGE_SIZE && (
              <p className="text-center text-xs text-text-muted mt-10 font-medium">
                ✓ All {filtered.length} cars loaded
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Cars;
