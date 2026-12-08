import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, Phone, ArrowRight, Shield } from "lucide-react";
import toast from "react-hot-toast";
import { signupApi } from "@/features/auth/api";
import { ROUTES } from "@/config/routes";
import { Button, Input, Select } from "@/components/ui";
import car1 from "../assets/image/car1.jpg";

interface FormState {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: string;
  invite_code: string;
}

const ROLE_OPTIONS = [
  { value: "user", label: "Customer", desc: "Book cars and manage your rentals" },
  { value: "owner", label: "Car Owner", desc: "List your cars for rent" },
  { value: "admin", label: "Admin", desc: "Manage the platform" },
] as const;

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "user",
    invite_code: "",
  });
  const [loading, setLoading] = useState(false);

  const set =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const isPrivileged = form.role === "owner" || form.role === "admin";

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const t = toast.loading("Creating account...");
    try {
      const payload: { name: string; email: string; password: string; phone: string; role: string; invite_code?: string } = {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        role: form.role,
      };
      if (isPrivileged) {
        payload.invite_code = form.invite_code;
      }
      await signupApi(payload);
      toast.success("Account created! Please sign in.", { id: t });
      setTimeout(() => navigate(ROUTES.login), 800);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Signup failed";
      toast.error(msg, { id: t });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4 py-12">
      <div className="w-full max-w-5xl bg-surface rounded-3xl shadow-xl shadow-neutral-200/60 overflow-hidden flex">
        {/* Left — Image */}
        <div className="hidden md:block w-5/12 relative">
          <img
            src={car1}
            alt="car"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xs">C</span>
              </div>
              <span className="text-white font-black text-lg">
                Car<span className="text-brand-400">Go</span>
              </span>
            </div>
            <h2 className="text-white text-3xl font-black leading-tight tracking-tight">
              Join thousands
              <br />
              <span className="text-brand-400">of happy drivers.</span>
            </h2>
            <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
              Create your free account and start booking premium cars today.
            </p>
            <div className="flex gap-6 mt-6">
              {(
                [
                  ["1200+", "Cars"],
                  ["10K+", "Users"],
                  ["4.9★", "Rating"],
                ] as [string, string][]
              ).map(([v, l]) => (
                <div key={l}>
                  <p className="text-white font-black text-lg">{v}</p>
                  <p className="text-neutral-400 text-xs">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-12 py-12">
          <div className="flex bg-neutral-100 rounded-2xl p-1 mb-8">
            <Link
              to={ROUTES.login}
              className="flex-1 text-center py-2.5 text-neutral-400 text-sm font-semibold hover:text-neutral-700 transition-colors"
            >
              Sign In
            </Link>
            <div className="flex-1 bg-surface text-text text-center py-2.5 rounded-xl text-sm font-bold shadow-sm">
              Sign Up
            </div>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-black text-text tracking-tight">
              Create account
            </h1>
            <p className="text-neutral-400 text-sm mt-1">
              Fill in your details to get started
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                icon={<User size={16} />}
                type="text"
                placeholder="John Doe"
                value={form.name}
                onChange={set("name")}
                required
              />
              <Input
                label="Phone"
                icon={<Phone size={16} />}
                type="tel"
                placeholder="+977 98..."
                value={form.phone}
                onChange={set("phone")}
                required
              />
            </div>

            <Input
              label="Email"
              icon={<Mail size={16} />}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={set("email")}
              required
            />
            <Input
              label="Password"
              icon={<Lock size={16} />}
              showPassword
              type="password"
              value={form.password}
              onChange={set("password")}
              placeholder="Min. 8 characters"
              required
            />

            <Select
              label="Account Role"
              value={form.role}
              onChange={set("role")}
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </Select>

            {isPrivileged && (
              <Input
                label="Invite Code"
                icon={<Shield size={16} />}
                type="text"
                placeholder="e.g. ADMIN-2026"
                value={form.invite_code}
                onChange={set("invite_code")}
                required
              />
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full py-3.5"
            >
              {loading ? "Creating..." : "Create Account"} <ArrowRight size={16} />
            </Button>
          </form>

          <p className="text-center text-neutral-400 text-sm mt-5">
            Already have an account?{" "}
            <Link
              to={ROUTES.login}
              className="text-brand-600 font-bold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
