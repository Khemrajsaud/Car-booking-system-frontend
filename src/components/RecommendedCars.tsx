import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Fuel,
  Users,
} from "lucide-react";
import type { CarWithSimilarity } from "@/types";
import { fetchRecommendations } from "@/features/cars/api";
import { resolveCarImageUrl } from "@/utils/carImage";
import { formatPrice } from "@/lib/format";
import { Spinner } from "@/components/ui";

interface RecommendedCarsProps {
  currentCarId: string;
}

const RecommendedCars = ({ currentCarId }: RecommendedCarsProps) => {
  const [recommendations, setRecommendations] = useState<CarWithSimilarity[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentCarId) return;
    setLoading(true);
    fetchRecommendations(currentCarId)
      .then((res) => setRecommendations(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [currentCarId]);

  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center gap-3">
        <Spinner size={28} className="animate-spin text-brand-600" />
        <p className="text-text-muted text-sm font-medium">
          Finding similar cars with AI...
        </p>
      </div>
    );
  }

  if (recommendations.length === 0) return null;

  return (
    <section className="bg-neutral-50 py-16 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
              <Sparkles size={18} className="text-white" fill="currentColor" />
            </div>
            <div>
              <p className="text-brand-600 text-xs font-bold uppercase tracking-widest">
                Car Recommendation
              </p>
              <h2 className="text-2xl font-black text-text tracking-tight">
                Similar Vehicles
              </h2>
            </div>
          </div>
          <span className="hidden md:block text-xs font-bold text-text-muted bg-neutral-100 px-3 py-1.5 rounded-lg uppercase tracking-wider">
            KNN Algorithm
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {recommendations.map((car) => (
            <div
              key={car.car_id}
              onClick={() => navigate(`/car-details/${car.car_id}`)}
              className="group bg-surface border border-border overflow-hidden hover:border-brand-300 hover:shadow-lg hover:shadow-brand-50 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-36 overflow-hidden bg-neutral-100">
                <img
                  src={resolveCarImageUrl(car.image)}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&auto=format&fit=crop";
                  }}
                />
                {car.similarity > 0 && (
                  <div className="absolute top-2 right-2 bg-brand-600 text-white text-[9px] font-black px-2 py-1 rounded-lg">
                    {Math.round(car.similarity)}% Match
                  </div>
                )}
              </div>

              <div className="p-3.5">
                <h3 className="text-sm font-black text-text tracking-tight leading-tight mb-0.5">
                  {car.brand} {car.model}
                </h3>
                <p className="text-[10px] font-bold text-text-muted uppercase mb-2">
                  {car.type}
                </p>

                <div className="flex gap-1.5 mb-3">
                  <div className="flex-1 bg-neutral-50 rounded-lg py-1.5 flex items-center justify-center gap-1">
                    <Fuel size={10} className="text-brand-600" />
                    <span className="text-[9px] font-bold text-text-muted">
                      {car.fuel_type}
                    </span>
                  </div>
                  <div className="flex-1 bg-neutral-50 rounded-lg py-1.5 flex items-center justify-center gap-1">
                    <Users size={10} className="text-brand-600" />
                    <span className="text-[9px] font-bold text-text-muted">
                      {car.seating_capacity}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-sm font-black text-text">
                    {formatPrice(car.price_per_day)}
                    <span className="text-[9px] text-text-muted font-medium ml-0.5">
                      /day
                    </span>
                  </p>
                  <ArrowRight
                    size={14}
                    className="text-brand-600 group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecommendedCars;
