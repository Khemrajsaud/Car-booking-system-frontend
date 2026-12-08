import { Link } from "react-router-dom";
import { Instagram, Twitter, Linkedin, Mail } from "lucide-react";
import type { ReactElement } from "react";

interface NavLink {
  label: string;
  to: string;
}

interface SocialLink {
  icon: ReactElement;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "Fleet", to: "/cars" },
  { label: "Booking", to: "/booking" },
  { label: "Login", to: "/login" },
];

const SOCIAL_LINKS: SocialLink[] = [
  { icon: <Instagram size={16} />, href: "#" },
  { icon: <Twitter size={16} />, href: "#" },
  { icon: <Linkedin size={16} />, href: "#" },
  { icon: <Mail size={16} />, href: "mailto:info@cargo.com" },
];

const Footer = () => (
  <footer className="bg-zinc-900 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 bg-emerald-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xs">C</span>
          </div>
          <span className="text-white font-black text-base tracking-tight">
            Car<span className="text-emerald-500">Go</span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-zinc-400 hover:text-white text-sm font-medium transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((s, i) => (
            <a
              key={i}
              href={s.href}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-emerald-600 flex items-center justify-center text-zinc-400 hover:text-white transition-all"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-zinc-500 text-xs">
          © 2026 CarGo Rental. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="text-zinc-500 hover:text-zinc-300 text-xs transition-colors">
            Privacy
          </a>
          <a href="#" className="text-zinc-500 hover:text-zinc-300 text-xs transition-colors">
            Terms
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
