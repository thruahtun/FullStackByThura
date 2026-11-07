import { useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router";
import { signOut, useSession } from "@/lib/auth-client";
import { useCartStore } from "@/store/useCartStore";
import {
  ShoppingBag,
  LogOut,
  User,
  Search,
  ShoppingCart,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Navbar ───────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "About", to: "/about" },
];

function Navbar() {
  const { data: session } = useSession();
  const totalItems = useCartStore((state) => state.getTotalItems());
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const scrollToCategories = () => {
    setMobileOpen(false);
    const el = document.getElementById("categories");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/products");
    }
  };

  return (
    <header className="bg-white border-b border-stone-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-black text-xl text-amber-700 flex-shrink-0"
        >
          <ShoppingBag className="size-6" />
          <span>FurnCo</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.label}
                to={link.to}
                className={cn(
                  "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all",
                  isActive
                    ? "bg-amber-100/70 text-amber-800"
                    : "text-stone-600 hover:text-amber-700 hover:bg-stone-50"
                )}
              >
                <span>{link.label}</span>
                {link.hasBadge && totalItems > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-amber-600 text-white text-[11px] font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>
            );
          })}
          <button
            onClick={scrollToCategories}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-stone-600 hover:text-amber-700 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            Categories
          </button>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Cart Icon Link */}
          <Link
            to="/cart"
            aria-label="View shopping cart"
            className={cn(
              "relative flex size-10 items-center justify-center rounded-xl text-stone-600 hover:text-amber-700 hover:bg-amber-50 transition-colors",
              location.pathname === "/cart" && "bg-amber-100 text-amber-900"
            )}
          >
            <ShoppingCart className="size-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 size-5 rounded-full bg-amber-600 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                {totalItems}
              </span>
            )}
          </Link>

          {/* User area */}
          {session && (
            <>
              <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-stone-100 ml-1">
                <div className="size-7 rounded-full bg-amber-100 flex items-center justify-center">
                  <User className="size-3.5 text-amber-700" />
                </div>
                <span className="text-sm font-medium text-stone-700 hidden lg:block max-w-28 truncate">
                  {session.user.name}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                aria-label="Sign out"
                className="hidden sm:flex items-center gap-1 text-sm text-stone-400 hover:text-rose-600 transition-colors"
              >
                <LogOut className="size-4" />
                <span className="hidden lg:block">Sign out</span>
              </button>
            </>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="flex md:hidden size-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 transition-colors ml-1"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300",
          mobileOpen ? "max-h-96 border-t border-stone-100" : "max-h-0"
        )}
      >
        <nav className="flex flex-col px-4 py-3 gap-1 bg-white">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-lg text-sm font-semibold text-stone-600 hover:text-amber-700 hover:bg-amber-50 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/cart"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold text-stone-600 hover:text-amber-700 hover:bg-amber-50 transition-colors"
          >
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-600 text-white text-xs font-bold">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            onClick={scrollToCategories}
            className="text-left px-4 py-2.5 rounded-lg text-sm font-semibold text-stone-600 hover:text-amber-700 hover:bg-amber-50 transition-colors cursor-pointer"
          >
            Categories
          </button>
          {session && (
            <button
              onClick={handleSignOut}
              className="mt-1 flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="size-4" />
              Sign out
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="flex items-center gap-2 font-black text-xl text-amber-400">
              <ShoppingBag className="size-6" />
              <span>FurnCo</span>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed">
              Crafting beautiful spaces with timeless furniture since 2010. Quality you can feel, style that lasts.
            </p>
            <div className="flex gap-3">
              {/* Facebook */}
              <a href="#" aria-label="Facebook" className="size-9 rounded-lg bg-stone-800 hover:bg-amber-700 flex items-center justify-center transition-colors">
                <svg className="size-4 text-stone-300 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className="size-9 rounded-lg bg-stone-800 hover:bg-amber-700 flex items-center justify-center transition-colors">
                <svg className="size-4 text-stone-300 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              {/* X / Twitter */}
              <a href="#" aria-label="Twitter" className="size-9 rounded-lg bg-stone-800 hover:bg-amber-700 flex items-center justify-center transition-colors">
                <svg className="size-4 text-stone-300 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-5 uppercase tracking-wider text-xs">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Home", to: "/" },
                { label: "Products", to: "/products" },
                { label: "Shopping Cart", to: "/cart" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-stone-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h4 className="font-bold text-white mb-5 uppercase tracking-wider text-xs">
              Categories
            </h4>
            <ul className="flex flex-col gap-3">
              {["Living Room", "Bedroom", "Dining", "Office"].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat)}`}
                    className="text-stone-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="font-bold text-white mb-5 uppercase tracking-wider text-xs">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Mail className="size-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <span className="text-stone-400 text-sm">hello@furnco.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="size-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <span className="text-stone-400 text-sm">+1 (800) 386-7626</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="size-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <span className="text-stone-400 text-sm">
                  248 Design Ave, Suite 12<br />
                  San Francisco, CA 94105
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-500 text-xs">
            © {new Date().getFullYear()} FurnCo, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-stone-500 text-xs">
            <span className="text-stone-600 font-medium">We accept:</span>
            <span className="px-2.5 py-1 bg-stone-800 rounded text-stone-400">Visa</span>
            <span className="px-2.5 py-1 bg-stone-800 rounded text-stone-400">Mastercard</span>
            <span className="px-2.5 py-1 bg-stone-800 rounded text-stone-400">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Root Layout ──────────────────────────────────────────────────────────────

const RootLayout = () => {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
