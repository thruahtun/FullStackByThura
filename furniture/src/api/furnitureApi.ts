// Sample API Client for Furniture E-Commerce powered by Axios
// Categories: Living Room, Bedroom, Dining, Office
import { axiosClient } from "./axiosClient";

export type FurnitureCategory = "Living Room" | "Bedroom" | "Dining" | "Office";

export interface ProductItem {
  id: string | number;
  name: string;
  category: FurnitureCategory;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  description: string;
  image: string;
  inStock: boolean;
  stockCount: number;
  featured?: boolean;
  badge?: string;
  material?: string;
}

export interface CategoryInfo {
  name: FurnitureCategory;
  description: string;
  itemCount: number;
  slug: string;
  image: string;
  iconName: "Sofa" | "BedDouble" | "UtensilsCrossed" | "Monitor";
  accentColor: string;
}

export const CATEGORIES_DATA: CategoryInfo[] = [
  {
    name: "Living Room",
    slug: "living-room",
    description: "Sofas, lounge chairs, coffee tables, and accent media consoles.",
    itemCount: 48,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    iconName: "Sofa",
    accentColor: "from-amber-800 to-amber-950",
  },
  {
    name: "Bedroom",
    slug: "bedroom",
    description: "Plush platform beds, nightstands, dressers, and ambient lighting.",
    itemCount: 36,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    iconName: "BedDouble",
    accentColor: "from-stone-700 to-stone-900",
  },
  {
    name: "Dining",
    slug: "dining",
    description: "Solid hardwood dining tables, ergonomic chairs, and bar cabinets.",
    itemCount: 28,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80",
    iconName: "UtensilsCrossed",
    accentColor: "from-amber-900 to-stone-900",
  },
  {
    name: "Office",
    slug: "office",
    description: "Ergonomic executive desks, task chairs, and modular bookcases.",
    itemCount: 24,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    iconName: "Monitor",
    accentColor: "from-stone-800 to-amber-900",
  },
];

// High-quality curated sample dataset matching the 4 exact categories
export const SAMPLE_PRODUCTS: ProductItem[] = [
  // --- Living Room ---
  {
    id: "lr-1",
    name: "Nordic Velvet Lounge Armchair",
    category: "Living Room",
    price: 489,
    originalPrice: 620,
    discountPercentage: 21,
    rating: 4.9,
    reviewCount: 128,
    description: "Deep-cushioned Scandinavian armchair upholstered in stain-resistant amber velvet with solid oak legs.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 14,
    featured: true,
    badge: "Best Seller",
    material: "Velvet & Oak",
  },
  {
    id: "lr-2",
    name: "Cloud 3-Seater Modular Sofa",
    category: "Living Room",
    price: 1399,
    originalPrice: 1750,
    discountPercentage: 20,
    rating: 4.8,
    reviewCount: 94,
    description: "Down-filled modular sofa with ultra-soft performance fabric and heavy-gauge steel suspension.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 6,
    featured: true,
    badge: "Popular",
    material: "Textured Linen",
  },
  {
    id: "lr-3",
    name: "Travertine Round Coffee Table",
    category: "Living Room",
    price: 349,
    originalPrice: 420,
    discountPercentage: 17,
    rating: 4.7,
    reviewCount: 52,
    description: "Handcrafted natural travertine stone top set on sculpted solid fluted wood cylinder base.",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 19,
    material: "Travertine & Walnut",
  },
  {
    id: "lr-4",
    name: "Mid-Century Walnut Media Console",
    category: "Living Room",
    price: 720,
    rating: 4.6,
    reviewCount: 41,
    description: "Slatted tambour door entertainment console with integrated cable management and soft-close hinges.",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 8,
    material: "American Walnut",
  },

  // --- Bedroom ---
  {
    id: "br-1",
    name: "Aura Upholstered Platform Bed",
    category: "Bedroom",
    price: 899,
    originalPrice: 1150,
    discountPercentage: 22,
    rating: 4.9,
    reviewCount: 115,
    description: "Low-profile bed frame wrapped in breathable oatmeal linen with an integrated padded headboard.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 9,
    featured: true,
    badge: "Top Rated",
    material: "Oatmeal Linen",
  },
  {
    id: "br-2",
    name: "Kyoto Minimalist Oak Nightstand",
    category: "Bedroom",
    price: 219,
    originalPrice: 280,
    discountPercentage: 21,
    rating: 4.7,
    reviewCount: 76,
    description: "Dual-tier bedside table featuring a soft-glide felt-lined drawer and wireless charging nook.",
    image: "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 22,
    material: "White Oak",
  },
  {
    id: "br-3",
    name: "Solstice 6-Drawer Dresser",
    category: "Bedroom",
    price: 940,
    rating: 4.8,
    reviewCount: 38,
    description: "Spacious bedroom dresser with brass tab handles, dovetail joinery, and anti-tip wall anchoring.",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 5,
    badge: "Low Stock",
    material: "Solid Walnut & Brass",
  },
  {
    id: "br-4",
    name: "Bouclé Vanity Stool & Bench",
    category: "Bedroom",
    price: 185,
    originalPrice: 230,
    discountPercentage: 19,
    rating: 4.6,
    reviewCount: 49,
    description: "Curved accent bench wrapped in textured cream bouclé with hidden storage compartment under the seat.",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 16,
    material: "Bouclé Fabric",
  },

  // --- Dining ---
  {
    id: "dn-1",
    name: "Artisan Solid Walnut Dining Table",
    category: "Dining",
    price: 1249,
    originalPrice: 1599,
    discountPercentage: 22,
    rating: 4.9,
    reviewCount: 88,
    description: "Seats 8 comfortably with organic live-edge contours, hand-rubbed oil finish, and black steel trestle legs.",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 7,
    featured: true,
    badge: "Handcrafted",
    material: "Live Edge Walnut",
  },
  {
    id: "dn-2",
    name: "Vienna Cane Dining Chairs (Set of 2)",
    category: "Dining",
    price: 360,
    originalPrice: 440,
    discountPercentage: 18,
    rating: 4.8,
    reviewCount: 104,
    description: "Classic bentwood dining chairs with natural woven cane backrest and high-density foam seat cushion.",
    image: "https://images.unsplash.com/photo-1580481077195-c22ae282713e?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 18,
    featured: true,
    badge: "Set of 2",
    material: "Bentwood & Cane",
  },
  {
    id: "dn-3",
    name: "Milan Ribbed Glass Bar Cabinet",
    category: "Dining",
    price: 820,
    rating: 4.7,
    reviewCount: 32,
    description: "Fluted tempered glass sideboard with stemware racks, adjustable wine bottle shelving, and interior LED light.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 4,
    badge: "Only 4 Left",
    material: "Fluted Glass & Oak",
  },
  {
    id: "dn-4",
    name: "Pebble Ceramic Pendant Light",
    category: "Dining",
    price: 145,
    originalPrice: 190,
    discountPercentage: 23,
    rating: 4.6,
    reviewCount: 61,
    description: "Hand-thrown matte terracotta ceramic pendant light casting a warm, glare-free glow over dining tables.",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 25,
    material: "Terracotta Ceramic",
  },

  // --- Office ---
  {
    id: "of-1",
    name: "Apex Electric Standing Executive Desk",
    category: "Office",
    price: 780,
    originalPrice: 950,
    discountPercentage: 18,
    rating: 4.9,
    reviewCount: 142,
    description: "Dual-motor motorized standing desk with solid oak top, 4 memory height presets, and wireless desk pad.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 11,
    featured: true,
    badge: "Top Seller",
    material: "Solid Oak & Steel",
  },
  {
    id: "of-2",
    name: "ErgoPro Breathable Task Chair",
    category: "Office",
    price: 420,
    originalPrice: 530,
    discountPercentage: 20,
    rating: 4.8,
    reviewCount: 210,
    description: "Ergonomic mesh office chair with dynamic lumbar support, 4D adjustable armrests, and 135° recline lock.",
    image: "https://images.unsplash.com/photo-1580481077195-c22ae282713e?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 15,
    featured: true,
    badge: "Ergonomic",
    material: "Breathable ElastoMesh",
  },
  {
    id: "of-3",
    name: "Linear Modular Bookcase Shelf",
    category: "Office",
    price: 495,
    rating: 4.7,
    reviewCount: 39,
    description: "Architectural 5-tier open shelving unit constructed with powder-coated steel frame and oak timber shelves.",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 8,
    material: "Powder-coated Steel & Oak",
  },
  {
    id: "of-4",
    name: "Brass Arm Balanced Desk Lamp",
    category: "Office",
    price: 129,
    originalPrice: 165,
    discountPercentage: 21,
    rating: 4.7,
    reviewCount: 87,
    description: "Precision-balanced counterweight task lamp with dimmable warm LED and integrated USB-C device port.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    inStock: true,
    stockCount: 30,
    material: "Brushed Brass",
  },
];

// Sample API fetcher with automatic fallback & simulated network delay
export async function fetchSampleFurnitureProducts(options: {
  category?: string;
  search?: string;
  limit?: number;
} = {}): Promise<ProductItem[]> {
  // Query sample API via Axios
  try {
    const endpoint = options.category
      ? `/products/category/furniture`
      : `/products/category/furniture?limit=12`;

    const response = await axiosClient.get<{ products: any[] }>(endpoint, {
      timeout: 2500,
    });

    const data = response.data;
    if (Array.isArray(data.products) && data.products.length > 0) {
      // Map DummyJSON products into our 4 categories
      const mappedFromApi: ProductItem[] = data.products.map((p: any, idx: number) => {
          const cat = CATEGORIES_DATA[idx % CATEGORIES_DATA.length].name;
          return {
            id: `api-${p.id}`,
            name: p.title,
            category: cat,
            price: p.price,
            originalPrice: Math.round(p.price * 1.25),
            discountPercentage: Math.round(p.discountPercentage || 20),
            rating: p.rating || 4.7,
            reviewCount: Math.floor(Math.random() * 80) + 20,
            description: p.description,
            image: p.thumbnail || p.images?.[0] || SAMPLE_PRODUCTS[idx % SAMPLE_PRODUCTS.length].image,
            inStock: (p.stock || 10) > 0,
            stockCount: p.stock || 12,
            featured: idx < 4,
            badge: idx % 2 === 0 ? "Featured" : undefined,
          };
        });

        // Combine API data with curated furniture items for rich catalog
        let combined = [...SAMPLE_PRODUCTS, ...mappedFromApi];

        if (options.category && options.category !== "All") {
          combined = combined.filter(
            (item) => item.category.toLowerCase() === options.category?.toLowerCase()
          );
        }

        if (options.search) {
          const q = options.search.toLowerCase();
          combined = combined.filter(
            (item) =>
              item.name.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q) ||
              item.category.toLowerCase().includes(q)
          );
        }

        if (options.limit) {
          combined = combined.slice(0, options.limit);
        }

        return combined;
      }
  } catch {
    // Fallback gracefully to our curated sample dataset
  }

  // Artificial short delay to simulate responsive real API fetch
  await new Promise((resolve) => setTimeout(resolve, 150));

  let results = [...SAMPLE_PRODUCTS];

  if (options.category && options.category !== "All") {
    results = results.filter(
      (item) => item.category.toLowerCase() === options.category?.toLowerCase()
    );
  }

  if (options.search) {
    const q = options.search.toLowerCase();
    results = results.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.material && item.material.toLowerCase().includes(q))
    );
  }

  if (options.limit) {
    results = results.slice(0, options.limit);
  }

  return results;
}

export async function fetchFeaturedFurniture(): Promise<ProductItem[]> {
  const all = await fetchSampleFurnitureProducts();
  return all.filter((p) => p.featured).slice(0, 8);
}
