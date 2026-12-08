import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { loginApi } from "@/features/auth/api";
import { setSession } from "@/lib/storage";
import { ROUTES } from "@/config/routes";
import { ADMIN_ROLES } from "@/config/constants";
import { Button, Input } from "@/components/ui";
import car1 from "../assets/image/car1.jpg";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const t = toast.loading("Signing in...");
    try {
      const data = await loginApi(email, password);
      setSession(data.token, data.user);
      toast.success(`Welcome back, ${data.user.name}!`, { id: t });
      setTimeout(() => {
        navigate(
          ADMIN_ROLES.includes(data.user.role) ? ROUTES.admin.root : ROUTES.home
        );
      }, 800);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Invalid credentials";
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
              Premium cars,
              <br />
              <span className="text-brand-400">seamless booking.</span>
            </h2>
            <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
              Thousands of vehicles across Kathmandu Valley, ready when you are.
            </p>
          </div>
        </div>

        {/* Right — Form */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-12 py-12">
          <div className="flex bg-neutral-100 rounded-2xl p-1 mb-8">
            <div className="flex-1 bg-surface text-text text-center py-2.5 rounded-xl text-sm font-bold shadow-sm">
              Sign In
            </div>
            <Link
              to={ROUTES.signup}
              className="flex-1 text-center py-2.5 text-neutral-400 text-sm font-semibold hover:text-neutral-700 transition-colors"
            >
              Sign Up
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-black text-text tracking-tight">
              Welcome back
            </h1>
            <p className="text-neutral-400 text-sm mt-1">
              Sign in to your CarGo account
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Email"
              icon={<Mail size={16} />}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
            <Input
              label="Password"
              icon={<Lock size={16} />}
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              showPassword={showPass}
              toggleShowPassword={() => setShowPass((v) => !v)}
            />

            <Button
              type="submit"
              disabled={loading}
              className="w-full py-3.5"
            >
              {loading ? "Signing in..." : "Sign In"} <ArrowRight size={16} />
            </Button>
          </form>

          <p className="text-center text-neutral-400 text-sm mt-6">
            Don&apos;t have an account?{" "}
            <Link
              to={ROUTES.signup}
              className="text-brand-600 font-bold hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
