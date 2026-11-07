import { Link } from "react-router";
import {
  Sparkles,
  ShieldCheck,
  Leaf,
  Hammer,
  Truck,
  HeartHandshake,
  Award,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const VALUES = [
  {
    icon: <Leaf className="size-6 text-emerald-600" />,
    title: "Sustainably Sourced",
    description:
      "All timbers are 100% FSC-certified American walnut, white oak, and ash harvested from responsibly managed forests.",
    bg: "bg-emerald-50",
  },
  {
    icon: <Hammer className="size-6 text-amber-700" />,
    title: "Master Artisanship",
    description:
      "Precision dovetail joinery, hand-rubbed oil finishes, and heavy-gauge steel frameworks built to last generations.",
    bg: "bg-amber-50",
  },
  {
    icon: <Award className="size-6 text-amber-600" />,
    title: "Honest Pricing",
    description:
      "By designing in-house and delivering direct to your door, we eliminate conventional showroom markups by up to 50%.",
    bg: "bg-amber-50",
  },
  {
    icon: <HeartHandshake className="size-6 text-stone-700" />,
    title: "In-Home Commitment",
    description:
      "Every piece comes with a 60-day in-home trial, 10-year structural warranty, and complimentary white-glove setup.",
    bg: "bg-stone-100",
  },
];

const MILESTONES = [
  { year: "2010", title: "Founded in San Francisco", desc: "Started as a small custom timber workshop crafting solid oak dining tables." },
  { year: "2015", title: "Living & Bedroom Launch", desc: "Expanded into ergonomic modular sofas and clean-lined platform beds." },
  { year: "2020", title: "Zero-Carbon Logistics", desc: "Introduced fully recyclable flat-pack protective shipping and white-glove inside setup." },
  { year: "2026", title: "50,000+ Homes Furnished", desc: "Recognized as a leading modern furniture design house nationwide." },
];

const TEAM = [
  {
    name: "Elena Vance",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    bio: "Former architectural designer with a passion for timeless Scandinavian simplicity.",
  },
  {
    name: "David Chen",
    role: "Head of Timber & Craft",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    bio: "Third-generation master woodworker overseeing material sourcing and joinery standards.",
  },
  {
    name: "Maya Lindqvist",
    role: "Principal Furniture Stylist",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    bio: "Expert in spatial ergonomics, sustainable bouclé upholstery, and living room acoustics.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* ─── Hero Section ─── */}
      <section className="relative bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950 text-white py-24 px-6 overflow-hidden">
        <div className="absolute top-1/3 right-10 size-96 rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide">
            <Sparkles className="size-3.5" />
            Our Heritage &amp; Philosophy
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1]">
            Designing Furniture for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-300">
              Generations to Come
            </span>
          </h1>

          <p className="text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            At FurnCo, we believe a home isn’t just furnished—it’s curated. We blend architectural integrity, sustainably harvested solid hardwoods, and mindful craftsmanship to create furniture you’ll love today, tomorrow, and decades from now.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm transition-all shadow-lg shadow-amber-950/40 hover:-translate-y-0.5"
            >
              Explore Our Collection <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Story & Mission Grid ─── */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
              The FurnCo Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight leading-tight">
              Craftsmanship Shouldn’t Come with Compromise
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              We started in 2010 with a single bench in a San Francisco workshop. Frustrated by flat-pack furniture destined for landfills and traditional showrooms inflating prices by 300%, we set out to build a new standard.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Today, our in-house design studio creates cohesive collections across <strong>Living Room</strong>, <strong>Bedroom</strong>, <strong>Dining</strong>, and <strong>Office</strong> environments. Every curve, fabric weave, and brass handle is engineered for everyday durability and enduring beauty.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-stone-800 text-sm font-semibold">
                <CheckCircle2 className="size-5 text-emerald-600 shrink-0" />
                <span>Zero particle board or plastic laminates—only solid hardwoods &amp; genuine metals</span>
              </div>
              <div className="flex items-center gap-3 text-stone-800 text-sm font-semibold">
                <CheckCircle2 className="size-5 text-emerald-600 shrink-0" />
                <span>Non-toxic, low-VOC organic water-based and natural oil finishes</span>
              </div>
              <div className="flex items-center gap-3 text-stone-800 text-sm font-semibold">
                <CheckCircle2 className="size-5 text-emerald-600 shrink-0" />
                <span>Complimentary white-glove delivery, room placement, and packaging removal</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-stone-200 aspect-4/3">
              <img
                src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1000&q=80"
                alt="Woodworking craft in studio"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlay badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-stone-200/80 max-w-xs hidden sm:block">
              <p className="text-2xl font-black text-amber-700">100%</p>
              <p className="text-xs font-semibold text-stone-800 mt-0.5">Sustainably Harvested Hardwood</p>
              <p className="text-[11px] text-stone-500 mt-1">FSC-certified American Walnut &amp; White Oak only.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Core Values ─── */}
      <section className="py-20 bg-white border-y border-stone-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
              What We Stand For
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight mt-1">
              Built on Uncompromising Principles
            </h2>
            <p className="text-stone-500 text-sm mt-2">
              Our core pillars guide every sketch, wood cut, and delivery route.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="p-6 rounded-2xl bg-stone-50 border border-stone-200/70 hover:shadow-md transition-shadow flex flex-col gap-3"
              >
                <div className="size-12 rounded-xl bg-white shadow-2xs flex items-center justify-center">
                  {val.icon}
                </div>
                <h3 className="text-base font-bold text-stone-900 mt-1">{val.title}</h3>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Timeline / Milestones ─── */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
            Our Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight mt-1">
            Over a Decade of Thoughtful Design
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MILESTONES.map((m) => (
            <div
              key={m.year}
              className="p-6 rounded-2xl bg-white border border-stone-200/80 shadow-xs flex flex-col gap-2 hover:border-amber-400 transition-colors"
            >
              <span className="text-2xl font-black text-amber-700">{m.year}</span>
              <h3 className="text-sm font-bold text-stone-900">{m.title}</h3>
              <p className="text-xs text-stone-500 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Leadership Team ─── */}
      <section className="py-20 bg-white border-t border-stone-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
              The People Behind FurnCo
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight mt-1">
              Meet Our Designers &amp; Makers
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-stone-50 rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all"
              >
                <div className="aspect-4/3 bg-stone-200 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <h3 className="font-bold text-stone-900 text-base">{member.name}</h3>
                  <p className="text-xs font-semibold text-amber-700">{member.role}</p>
                  <p className="text-xs text-stone-500 pt-2 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="py-20 bg-stone-900 text-white text-center">
        <div className="max-w-xl mx-auto px-6 flex flex-col items-center gap-4">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Ready to Design Your Dream Space?
          </h2>
          <p className="text-stone-300 text-sm max-w-md">
            Browse our living room, bedroom, dining, and office collections. Enjoy free shipping on orders over $200.
          </p>
          <Link
            to="/products"
            className="mt-2 inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm transition-all shadow-lg hover:-translate-y-0.5"
          >
            Start Browsing Products <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
