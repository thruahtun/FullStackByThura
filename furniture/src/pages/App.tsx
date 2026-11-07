import { useSession } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import { cn } from "@/lib/utils";
import {
  Star,
  Sofa,
  BedDouble,
  UtensilsCrossed,
  Monitor,
  Truck,
  ShieldCheck,
  RefreshCw,
  Headphones,
  ChevronRight,
  AlertCircle,
  RefreshCcw,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useFeaturedFurniture } from "@/hooks/useFurnitureProducts";
import { CATEGORIES_DATA } from "@/api/furnitureApi";
import { ProductCard } from "@/components/products/ProductCard";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBg: string;
}

interface Testimonial {
  initials: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  avatarBg: string;
}

const FEATURES: Feature[] = [
  {
    icon: <ShieldCheck className="size-7" />,
    title: "Artisan Quality",
    description:
      "Every piece is handcrafted from sustainably sourced solid hardwoods and durable high-resilience upholstery.",
    iconBg: "bg-amber-100 text-amber-700",
  },
  {
    icon: <Truck className="size-7" />,
    title: "Free White-Glove Delivery",
    description:
      "Complimentary inside-room delivery and packaging removal on all orders above $200.",
    iconBg: "bg-stone-100 text-stone-700",
  },
  {
    icon: <RefreshCw className="size-7" />,
    title: "60-Day In-Home Trial",
    description:
      "Live with your new furniture risk-free. Hassle-free exchanges or complete returns if not totally in love.",
    iconBg: "bg-amber-100 text-amber-700",
  },
  {
    icon: <Headphones className="size-7" />,
    title: "Interior Design Support",
    description:
      "Connect with certified interior stylists 7 days a week for personalized layout and finish recommendations.",
    iconBg: "bg-stone-100 text-stone-700",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    initials: "SR",
    name: "Sarah Reynolds",
    location: "New York, NY",
    rating: 5,
    quote:
      "The Nordic Velvet Lounge Armchair transformed our reading nook. The fabric texture is rich and the support is exceptional. We get compliments from everyone who visits.",
    avatarBg: "bg-amber-700",
  },
  {
    initials: "MK",
    name: "Marcus Kim",
    location: "Austin, TX",
    rating: 5,
    quote:
      "FurnCo made furnishing our new apartment seamless. White-glove delivery brought the walnut dining table right into the dining room. Stunning wood grain and build quality.",
    avatarBg: "bg-stone-700",
  },
  {
    initials: "LM",
    name: "Lena Morrison",
    location: "San Francisco, CA",
    rating: 5,
    quote:
      "I was hesitant about ordering a bed online, but the Aura Platform Bed exceeded all expectations. Rock solid, quiet, and the linen headboard feels super luxurious.",
    avatarBg: "bg-amber-800",
  },
];

function CategoryIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Sofa":
      return <Sofa className={className} />;
    case "BedDouble":
      return <BedDouble className={className} />;
    case "UtensilsCrossed":
      return <UtensilsCrossed className={className} />;
    case "Monitor":
      return <Monitor className={className} />;
    default:
      return <Sofa className={className} />;
  }
}

export default function App() {
  const navigate = useNavigate();
  const { data: session, isPending } = useSession();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const {
    data: featuredProducts,
    isLoading: productsLoading,
    isError: productsError,
    refetch,
  } = useFeaturedFurniture();

  useEffect(() => {
    if (!session && !isPending) {
      navigate("/login");
    }
  }, [session, isPending, navigate]);

  if (isPending) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-10 rounded-full border-3 border-amber-200 border-t-amber-700 animate-spin" />
          <p className="text-stone-500 text-sm font-medium">Preparing your space…</p>
        </div>
      </div>
    );
  }

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <div className="bg-stone-50">
      {/* ══════════════════════════════════════════════════════════════
          1. HERO SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] bg-gradient-to-br from-stone-950 via-amber-950 to-stone-900 overflow-hidden flex items-center">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-10 size-96 rounded-full bg-amber-600/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 size-96 rounded-full bg-orange-600/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Text & CTA */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide">
              <Sparkles className="size-3.5" />
              New 2026 Architectural Collection
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Furniture Crafted for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-300">
                Timeless Living
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 max-w-xl leading-relaxed">
              Elevate every corner of your home. Discover sustainably sourced, master-crafted designs across Living Room, Bedroom, Dining, and Office collections.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm transition-all shadow-lg shadow-amber-950/40 hover:-translate-y-0.5"
              >
                Explore All Products <ChevronRight className="size-4" />
              </Link>

              <a
                href="#categories"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-stone-700 hover:border-amber-500/50 text-stone-300 hover:text-white font-medium text-sm transition-all hover:bg-white/5"
              >
                Browse Categories
              </a>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-800/80">
              <div>
                <p className="text-2xl font-black text-white">4</p>
                <p className="text-xs text-stone-400 mt-0.5">Core Categories</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">100%</p>
                <p className="text-xs text-stone-400 mt-0.5">Solid Hardwood</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">4.9★</p>
                <p className="text-xs text-stone-400 mt-0.5">Customer Rating</p>
              </div>
            </div>
          </div>

          {/* Right Hero Showcase Cards */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-amber-500/20 aspect-4/3 group">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80"
                alt="Modern Living Room Setup"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent" />

              {/* Floating Highlight Card */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-stone-900/85 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider">
                    Featured Collection
                  </span>
                  <p className="text-white font-bold text-base mt-0.5">Cloud Modular Lounge Set</p>
                  <p className="text-stone-400 text-xs mt-0.5">Includes free white-glove assembly</p>
                </div>
                <Link
                  to="/products?category=Living+Room"
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-colors shrink-0"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          2. CATEGORIES SECTION (Living Room, Bedroom, Dining, Office)
      ══════════════════════════════════════════════════════════════ */}
      <section id="categories" className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
              Collections
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight mt-1">
              Shop by Category
            </h2>
            <p className="text-stone-500 text-sm mt-2 max-w-md">
              Targeted design solutions tailored specifically for Living Room, Bedroom, Dining, and Home Office spaces.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-amber-800 transition-colors"
          >
            All Products <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* 4 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES_DATA.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group relative rounded-2xl overflow-hidden aspect-3/4 flex flex-col justify-end p-6 border border-stone-200/80 shadow-xs hover:shadow-xl transition-all hover:-translate-y-1 duration-300"
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent group-hover:via-stone-950/50 transition-colors" />

              {/* Card Content */}
              <div className="relative z-10 flex flex-col gap-2">
                <div className="size-11 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-1 group-hover:bg-amber-600 group-hover:border-amber-600 transition-colors">
                  <CategoryIcon name={cat.iconName} className="size-5" />
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-white group-hover:text-amber-300 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-xs">
                    {cat.itemCount}+ items
                  </span>
                </div>

                <p className="text-xs text-stone-300 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform mt-1">
                  Explore {cat.name} <ChevronRight className="size-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          3. FEATURED PRODUCTS (Dynamically fetched from Sample API)
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-y border-stone-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
                Curated Selection
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight mt-1">
                Featured Furniture
              </h2>
              <p className="text-stone-500 text-sm mt-1">
                Hand-picked designs representing our highest craftsmanship and customer satisfaction.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-700 hover:text-amber-700 transition-colors"
            >
              Browse Full Catalog <ArrowRight className="size-4" />
            </Link>
          </div>

          {/* Skeletons while loading */}
          {productsLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-stone-200/80 bg-white p-4 space-y-4 animate-pulse">
                  <div className="aspect-4/3 bg-stone-200 rounded-xl" />
                  <div className="h-4 bg-stone-200 rounded-md w-1/3" />
                  <div className="h-5 bg-stone-200 rounded-md w-3/4" />
                  <div className="h-3 bg-stone-200 rounded-md w-full" />
                  <div className="h-6 bg-stone-200 rounded-md w-1/2 pt-2" />
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {productsError && (
            <div className="flex flex-col items-center justify-center py-16 gap-4 text-center rounded-2xl bg-stone-50 border border-stone-200">
              <div className="size-12 rounded-full bg-rose-50 flex items-center justify-center">
                <AlertCircle className="size-6 text-rose-500" />
              </div>
              <div>
                <p className="font-bold text-stone-800">Unable to load featured products</p>
                <p className="text-stone-500 text-xs mt-1">Please check your connection and retry.</p>
              </div>
              <button
                onClick={() => refetch()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-amber-700 transition-colors"
              >
                <RefreshCcw className="size-3.5" /> Retry Fetch
              </button>
            </div>
          )}

          {/* Product Cards Grid */}
          {!productsLoading && !productsError && featuredProducts && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          4. PROMOTIONAL BANNERS
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Main Seasonal Promo */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-stone-950 text-white p-8 sm:p-12 flex flex-col justify-between min-h-[340px]">
            {/* Background Image with Overlay */}
            <img
              src="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80"
              alt="Dining Room Set"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-transparent" />

            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-600 text-white text-xs font-bold uppercase tracking-wider mb-4">
                Seasonal Event
              </span>
              <h3 className="text-3xl sm:text-4xl font-black leading-tight tracking-tight">
                Up to <span className="text-amber-400">25% Off</span> <br />
                Dining &amp; Entertaining
              </h3>
              <p className="text-stone-300 text-sm mt-3 max-w-md">
                Upgrade your dining room with handcrafted solid oak tables, cane seating, and fluted glass bar sideboards.
              </p>
            </div>

            <div className="relative z-10 pt-6">
              <Link
                to="/products?category=Dining"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-stone-900 font-bold text-xs hover:bg-amber-100 transition-colors shadow-md"
              >
                Shop Dining Deals <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Secondary Office Banner */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-800 to-stone-900 text-white p-8 sm:p-10 flex flex-col justify-between min-h-[340px]">
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-amber-200 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-xs">
                Work From Home
              </span>
              <h3 className="text-2xl sm:text-3xl font-black leading-tight tracking-tight">
                Ergonomic Executive Desks &amp; Chairs
              </h3>
              <p className="text-stone-200 text-sm mt-2">
                Designed for peak daily productivity, comfort, and sophisticated workspace aesthetics.
              </p>
            </div>

            <div className="relative z-10 pt-6">
              <Link
                to="/products?category=Office"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors shadow-md"
              >
                Explore Office <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          5. WHY CHOOSE US
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-y border-stone-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
              The FurnCo Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight mt-1">
              Why Customers Love Us
            </h2>
            <p className="text-stone-500 text-sm mt-2">
              We stand behind every joint, cushion, and finish with industry-leading customer guarantees.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="p-6 rounded-2xl bg-stone-50 border border-stone-200/70 hover:shadow-md transition-shadow flex flex-col gap-3"
              >
                <div className={cn("size-12 rounded-xl flex items-center justify-center", feat.iconBg)}>
                  {feat.icon}
                </div>
                <h3 className="text-base font-bold text-stone-900 mt-1">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          6. TESTIMONIALS
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
            Verified Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight mt-1">
            Real Stories, Real Homes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-2xl bg-white border border-stone-200/80 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-stone-600 text-sm leading-relaxed italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
                <div
                  className={cn(
                    "size-9 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0",
                    t.avatarBg
                  )}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900">{t.name}</p>
                  <p className="text-[11px] text-stone-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          7. NEWSLETTER
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-2xl mx-auto px-6 text-center flex flex-col items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            Private VIP Access
          </span>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Receive Exclusive Releases &amp; Private Offers
          </h2>

          <p className="text-stone-300 text-sm max-w-md">
            Join 20,000+ design lovers. Be first to preview new collections and receive subscriber-only savings.
          </p>

          {subscribed ? (
            <div className="mt-4 p-4 rounded-xl bg-amber-950/80 border border-amber-600/40 text-amber-200 text-sm font-semibold">
              ✓ Thank you for subscribing! Check your inbox for your 10% welcome coupon.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex w-full max-w-md gap-2 mt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl bg-stone-800 border border-stone-700 text-white placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase tracking-wide transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}

          <p className="text-stone-500 text-xs mt-1">
            Zero spam. Unsubscribe anytime with a single click.
          </p>
        </div>
      </section>
    </div>
  );
}
