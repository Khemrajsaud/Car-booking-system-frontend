import { useState } from "react";
import {
  Upload,
  Car,
  Tag,
  Hash,
  Calendar,
  Fuel,
  Users,
  MapPin,
  ChevronRight,
  X,
} from "lucide-react";
import { addCar } from "@/features/admin/api";
import { toast } from "react-hot-toast";
import { Input, Button } from "@/components/ui";

interface FormData {
  car_id: string;
  brand: string;
  model: string;
  type: string;
  year: string;
  price_per_day: string;
  fuel_type: string;
  seating_capacity: string;
  location: string;
  description: string;
}

const AdminCars = () => {
  const [formData, setFormData] = useState<FormData>({
    car_id: "",
    brand: "",
    model: "",
    type: "",
    year: "",
    price_per_day: "",
    fuel_type: "",
    seating_capacity: "",
    location: "",
    description: "",
  });
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      (Object.keys(formData) as (keyof typeof formData)[]).forEach((k) =>
        data.append(k, formData[k])
      );
      if (image) data.append("image", image);
      await addCar(data);
      toast.success("Vehicle added successfully!");
      setFormData({
        car_id: "",
        brand: "",
        model: "",
        type: "",
        year: "",
        price_per_day: "",
        fuel_type: "",
        seating_capacity: "",
        location: "",
        description: "",
      });
      setImage(null);
      setPreview(null);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data
          ?.error ?? "Failed to add car";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface max-w-4xl mx-auto space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-text">
          Add New Vehicle
        </h1>
        <p className="text-sm mt-1 text-text-muted">
          Fill in the details to list a new car in the fleet.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="rounded-2xl border border-border p-5 bg-surface">
          <p className="text-xs font-bold uppercase tracking-wider mb-4 text-text-muted">
            Vehicle Photo
          </p>
          <div className="flex gap-4 items-start">
            <div
              className={`relative w-40 h-32 rounded-xl border-2 border-dashed flex items-center justify-center overflow-hidden transition-all ${
                preview
                  ? "border-brand-500"
                  : "border-border hover:border-brand-500"
              }`}
            >
              {preview ? (
                <>
                  <img
                    src={preview}
                    className="w-full h-full object-contain p-2"
                    alt="preview"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreview(null);
                      setImage(null);
                    }}
                    className="absolute top-1.5 right-1.5 bg-black/60 text-white rounded-full p-0.5"
                  >
                    <X size={12} />
                  </button>
                </>
              ) : (
                <label className="cursor-pointer flex flex-col items-center gap-2 p-4">
                  <Upload size={22} className="text-brand-500" />
                  <span className="text-xs font-semibold text-text-muted">
                    Upload
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              )}
            </div>
            <div className="flex-1 rounded-xl p-4 text-sm bg-neutral-50">
              <p className="font-bold mb-1 text-text">Photo Guidelines</p>
              <ul className="space-y-1 text-xs text-text-muted">
                <li>• Front 3/4 angle preferred</li>
                <li>• Clear background, good lighting</li>
                <li>• PNG or JPG, high resolution</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border p-5 bg-surface">
          <p className="text-xs font-bold uppercase tracking-wider mb-4 text-text-muted">
            Specifications
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Vehicle ID"
              name="car_id"
              value={formData.car_id}
              onChange={handleChange}
              placeholder="e.g. VHC-001"
              icon={<Hash size={14} />}
            />
            <Input
              label="Brand"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="e.g. Toyota"
              icon={<Tag size={14} />}
            />
            <Input
              label="Model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="e.g. RAV4"
              icon={<Car size={14} />}
            />
            <Input
              label="Type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              placeholder="e.g. SUV"
              icon={<Tag size={14} />}
            />
            <Input
              label="Year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="2024"
              icon={<Calendar size={14} />}
              type="number"
            />
            <Input
              label="Fuel Type"
              name="fuel_type"
              value={formData.fuel_type}
              onChange={handleChange}
              placeholder="Petrol / Electric"
              icon={<Fuel size={14} />}
            />
            <Input
              label="Seats"
              name="seating_capacity"
              value={formData.seating_capacity}
              onChange={handleChange}
              placeholder="5"
              icon={<Users size={14} />}
              type="number"
            />
            <Input
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Kathmandu"
              icon={<MapPin size={14} />}
            />
            <div className="md:col-span-2">
              <Input
                label="Price / Day (Rs.)"
                name="price_per_day"
                value={formData.price_per_day}
                onChange={handleChange}
                placeholder="5000"
                icon={<span className="text-xs font-bold">Rs.</span>}
                type="number"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-text-muted">
                Description
              </label>
              <textarea
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the vehicle..."
                className="w-full px-4 py-3 rounded-xl border border-border outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10 transition-all text-sm resize-none text-text"
                required
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-8 py-3"
          >
            {loading ? "Adding..." : "Add Vehicle"} <ChevronRight size={16} />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminCars;
