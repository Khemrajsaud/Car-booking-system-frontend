import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, Menu, X, LogOut } from "lucide-react";
import { getToken, clearSession } from "@/lib/storage";
import { ROUTES } from "@/config/routes";
import { NAV_LINKS } from "@/config/constants";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = getToken();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navSearch, setNavSearch] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/cars?search=${encodeURIComponent(navSearch)}`);
      setNavSearch("");
    }
  };

  const handleLogout = () => {
    clearSession();
    navigate(ROUTES.login);
  };

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surface/95 backdrop-blur-xl shadow-sm border-b border-border py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-1 group">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center mr-1">
              <span className="text-white font-black text-sm">C</span>
            </div>
            <span
              className={`text-xl font-black tracking-tight transition-colors ${
                scrolled ? "text-text" : "text-white"
              }`}
            >
              Car<span className="text-brand-500">Go</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  location.pathname === link.path
                    ? "bg-brand-600 text-white"
                    : scrolled
                    ? "text-text-muted hover:text-text hover:bg-surface-muted"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search cars..."
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                className={`pl-4 pr-10 py-2 rounded-xl text-sm font-medium outline-none transition-all w-44 lg:w-56 ${
                  scrolled
                    ? "bg-surface-muted border border-border focus:border-brand-500 focus:bg-surface text-text placeholder-text-muted"
                    : "bg-white/15 border border-white/20 focus:bg-white/25 text-white placeholder-white/60"
                }`}
              />
              <button
                type="submit"
                className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                  scrolled ? "text-text-muted" : "text-white/60"
                }`}
              >
                <Search size={15} />
              </button>
            </form>

            {token ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-neutral-900 hover:text-white text-white px-4 py-2 rounded-xl font-bold text-sm transition-all"
              >
                <LogOut size={15} /> Logout
              </button>
            ) : (
              <Link
                to={ROUTES.login}
                className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2 rounded-xl font-bold text-sm transition-all shadow-lg shadow-brand-600/20"
              >
                Sign In
              </Link>
            )}
          </div>

          <button
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              scrolled
                ? "text-text hover:bg-surface-muted"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-surface shadow-2xl p-8 transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-black text-text">
              Car<span className="text-brand-600">Go</span>
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl hover:bg-neutral-100"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} className="relative mb-6">
            <input
              type="text"
              placeholder="Search cars..."
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              className="w-full bg-neutral-100 px-4 py-3 pr-10 rounded-xl text-sm outline-none border border-transparent focus:border-brand-500"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
            >
              <Search size={16} />
            </button>
          </form>

          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  location.pathname === link.path
                    ? "bg-brand-600 text-white"
                    : "text-text-muted hover:bg-neutral-100"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            {token ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-neutral-900 hover:text-white text-white px-4 py-3 rounded-xl font-bold text-sm transition-all w-full justify-center"
              >
                <LogOut size={16} /> Logout
              </button>
            ) : (
              <Link
                to={ROUTES.login}
                className="block bg-brand-600 text-white text-center py-3 rounded-xl font-bold text-sm"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
