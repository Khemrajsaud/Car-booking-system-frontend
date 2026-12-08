import { useState, type ReactElement } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  Car,
  ArrowRight,
  Shield,
  Clock,
  Star,
  Zap,
  ChevronRight,
} from "lucide-react";
import hero from "../assets/image/hero.jpg";
import { Button } from "@/components/ui";
import { ROUTES } from "@/config/routes";

interface FeatureItem {
  icon: ReactElement;
  title: string;
  desc: string;
}

interface CarTypeItem {
  label: string;
  img: string;
}

const STATS: { value: string; label: string }[] = [
  { value: "500+", label: "Premium Cars" },
  { value: "10K+", label: "Happy Clients" },
  { value: "4.9★", label: "Average Rating" },
  { value: "24/7", label: "Support" },
];

const FEATURES: FeatureItem[] = [
  {
    icon: <Shield size={22} />,
    title: "Fully Insured",
    desc: "Every vehicle comes with comprehensive insurance coverage for your peace of mind.",
  },
  {
    icon: <Zap size={22} />,
    title: "Instant Booking",
    desc: "Book your dream car in under 2 minutes with our streamlined process.",
  },
  {
    icon: <Clock size={22} />,
    title: "24/7 Support",
    desc: "Our team is always available to assist you anytime, anywhere.",
  },
  {
    icon: <Star size={22} />,
    title: "AI Recommendations",
    desc: "Our KNN-powered AI suggests the perfect car based on your preferences.",
  },
];

const CAR_TYPES: CarTypeItem[] = [
  {
    label: "SUV",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&auto=format&fit=crop",
  },
  {
    label: "Sedan",
    img: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&auto=format&fit=crop",
  },
  {
    label: "Hatchback",
    img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=400&auto=format&fit=crop",
  },
  {
    label: "Electric",
    img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&auto=format&fit=crop",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("All Types");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (type !== "All Types") params.set("type", type);
    navigate(`/cars?${params.toString()}`);
  };

  return (
    <div className="bg-surface">
      <section className="relative min-h-screen flex items-center">
        <img
          src={hero}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 text-brand-400 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6">
              <Zap size={12} fill="currentColor" /> Car Booking System
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              Drive Your
              <br />
              <span className="text-brand-400">Ambition</span>
            </h1>

            <p className="text-neutral-300 text-lg leading-relaxed mb-10 max-w-lg">
              Premium vehicles, smart recommendations. Discover the perfect car
              for every journey with our platform.
            </p>

            <div className="bg-surface rounded-2xl p-4 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="flex items-center gap-3 bg-neutral-50 rounded-xl px-4 py-3 border border-border">
                  <MapPin size={18} className="text-brand-600 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      Location
                    </p>
                    <input
                      type="text"
                      placeholder="Kathmandu..."
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="outline-none text-sm font-medium text-text bg-transparent w-full placeholder-text-muted"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-neutral-50 rounded-xl px-4 py-3 border border-border">
                  <CalendarDays size={18} className="text-brand-600 shrink-0" />
                  <div className="min-w-0 w-full">
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      Date
                    </p>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="outline-none text-sm font-medium text-text bg-transparent w-full cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-neutral-50 rounded-xl px-4 py-3 border border-border">
                  <Car size={18} className="text-brand-600 shrink-0" />
                  <div className="min-w-0 w-full">
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      Type
                    </p>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="outline-none text-sm font-medium text-text bg-transparent w-full cursor-pointer"
                    >
                      <option>All Types</option>
                      <option>SUV</option>
                      <option>Sedan</option>
                      <option>Hatchback</option>
                      <option>MPV</option>
                      <option>Electric</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleSearch}
                  className="bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-brand-600/30"
                >
                  Find Your Ride <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-black text-white">{s.value}</p>
                <p className="text-xs text-white/60 font-medium uppercase tracking-wider">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-brand-600 text-xs font-bold uppercase tracking-widest mb-2">
                Browse
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-text tracking-tight">
                By Vehicle Type
              </h2>
            </div>
            <button
              onClick={() => navigate(ROUTES.cars)}
              className="hidden md:flex items-center gap-2 text-sm font-bold text-text-muted hover:text-brand-600 transition-colors"
            >
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CAR_TYPES.map((ct) => (
              <button
                key={ct.label}
                onClick={() => navigate(`/cars?type=${ct.label}`)}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
              >
                <img
                  src={ct.img}
                  alt={ct.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-black text-lg tracking-tight">
                    {ct.label}
                  </p>
                </div>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-lg p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight size={14} className="text-white" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-brand-600 text-xs font-bold uppercase tracking-widest mb-2">
              Why CarGo
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-text tracking-tight">
              Built for the Modern Driver
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-2xl border border-border hover:border-brand-200 hover:shadow-lg hover:shadow-brand-50 transition-all group"
              >
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-4 group-hover:bg-brand-600 group-hover:text-white transition-all">
                  {f.icon}
                </div>
                <h3 className="font-black text-text mb-2">{f.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-neutral-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Ready to Hit the Road?
          </h2>
          <p className="text-neutral-400 text-lg mb-8">
            Join thousands of satisfied customers. Book your perfect car today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate(ROUTES.cars)}
              className="flex items-center justify-center gap-2 shadow-lg shadow-brand-600/30"
            >
              Browse Fleet <ArrowRight size={16} />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => navigate(ROUTES.signup)}
              className="flex items-center justify-center gap-2 border border-white/10"
            >
              Create Account
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
