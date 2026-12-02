export interface VendorCategory {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  accent: string;
}

export interface CityFilter {
  id: string;
  name: string;
  image: string;
}

export const CITY_FILTERS: CityFilter[] = [
  {
    id: "all",
    name: "All Cities",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "Delhi",
    name: "Delhi NCR",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "Mumbai",
    name: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "Bangalore",
    name: "Bangalore",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "Hyderabad",
    name: "Hyderabad",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "Pune",
    name: "Pune",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "Jaipur",
    name: "Jaipur",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "Kolkata",
    name: "Kolkata",
    image:
      "https://images.unsplash.com/photo-1558431382-27e303142255?w=300&auto=format&fit=crop&q=80",
  },
];

export interface VendorItem {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  city: string;
  rating: number;
  reviewCount: number;
  tagline: string;
  coverImage: string;
  avatarImage?: string;
  websiteUrl: string;
  verified: boolean;
  featured?: boolean;
  tags: string[];
}

export const VENDOR_CATEGORIES: VendorCategory[] = [
  {
    id: "all",
    name: "All Vendors",
    tagline: "Explore every verified local business",
    icon: "✨",
    accent: "from-gray-900 to-gray-700",
  },
  {
    id: "makeup-beauty",
    name: "Makeup & Makeover",
    tagline: "Bridal, party & editorial artists",
    icon: "💄",
    accent: "from-rose-500 to-pink-600",
  },
  {
    id: "florists-decor",
    name: "Florists & Decor",
    tagline: "Fresh flowers, garlands & event decor",
    icon: "🌸",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: "boutique-fashion",
    name: "Boutique & Fashion",
    tagline: "Custom designer wear & ethnic styling",
    icon: "👗",
    accent: "from-violet-500 to-purple-600",
  },
  {
    id: "photography",
    name: "Photography & Reels",
    tagline: "Wedding, portrait & brand shoots",
    icon: "📸",
    accent: "from-amber-500 to-orange-600",
  },
  {
    id: "catering-sweets",
    name: "Catering & Sweets",
    tagline: "Authentic Maharashtrian & festive catering",
    icon: "🍽️",
    accent: "from-blue-500 to-indigo-600",
  },
  {
    id: "electric-scooters",
    name: "Electric Scooters",
    tagline: "EV two-wheelers, test rides & service",
    icon: "🛵",
    accent: "from-emerald-500 to-cyan-600",
  },
];

export const VENDORS: VendorItem[] = [
  {
    id: "comptech-nira",
    name: "Comptech Nira",
    categoryId: "electric-scooters",
    categoryName: "Electric Scooters",
    city: "Nira, Pune",
    rating: 4.9,
    reviewCount: 185,
    tagline: "Authorized Electric Scooter Showroom, Test Rides & EV Service",
    coverImage:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80",
    websiteUrl: "https://marketingsetu.com/comptech-nira",
    verified: true,
    featured: true,
    tags: ["Electric Scooters", "EV Showroom", "Test Ride & Service"],
  },
  {
    id: "amruta-makeover",
    name: "Amruta Makeover",
    categoryId: "makeup-beauty",
    categoryName: "Makeup & Makeover",
    city: "Pune, Maharashtra",
    rating: 4.9,
    reviewCount: 452,
    tagline: "Bridal HD & Airbrush Makeup Studio",
    coverImage:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80",
    avatarImage: "/testimonials/amruta-agrawal.png",
    websiteUrl: "https://marketingsetu.com/amruta-makeover",
    verified: true,
    featured: true,
    tags: ["Bridal Makeup", "Hair Styling", "Saree Draping"],
  },
  {
    id: "kumod-flowers",
    name: "Kumod Flowers",
    categoryId: "florists-decor",
    categoryName: "Florists & Decor",
    city: "Pune, Maharashtra",
    rating: 4.9,
    reviewCount: 318,
    tagline: "Fresh Flowers, Garlands, Bouquets & Wedding Car Decor",
    coverImage:
      "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=800&auto=format&fit=crop&q=80",
    avatarImage: "/testimonials/kumod-bhujbal.jpg",
    websiteUrl: "https://marketingsetu.com/kumod-flowers",
    verified: true,
    featured: true,
    tags: ["Wedding Decor", "Fresh Bouquets", "Car Decoration"],
  },
  {
    id: "designer-sanu",
    name: "Designer Sanu",
    categoryId: "boutique-fashion",
    categoryName: "Boutique & Fashion",
    city: "Pune, Maharashtra",
    rating: 4.8,
    reviewCount: 276,
    tagline: "Custom Bridal Blouses, Lehengas & Festive Ethnic Wear",
    coverImage:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80",
    avatarImage: "/testimonials/sanika-bondre.png",
    websiteUrl: "https://marketingsetu.com/designer-sanu",
    verified: true,
    featured: true,
    tags: ["Custom Stitching", "Bridal Wear", "Boutique"],
  },
  {
    id: "shree-photography",
    name: "Shree Candid Studio",
    categoryId: "photography",
    categoryName: "Photography & Reels",
    city: "Nashik, Maharashtra",
    rating: 4.8,
    reviewCount: 194,
    tagline: "Candid Wedding Photography, Pre-Wedding & Cinematic Reels",
    coverImage:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop&q=80",
    websiteUrl: "https://marketingsetu.com",
    verified: true,
    tags: ["Candid", "Pre-Wedding", "4K Reels"],
  },
  {
    id: "annapurna-caterers",
    name: "Annapurna Royal Caterers",
    categoryId: "catering-sweets",
    categoryName: "Catering & Sweets",
    city: "Kolhapur, Maharashtra",
    rating: 4.9,
    reviewCount: 410,
    tagline: "Pure Veg Wedding Feasts, Live Counters & Festive Sweets",
    coverImage:
      "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&auto=format&fit=crop&q=80",
    websiteUrl: "https://marketingsetu.com",
    verified: true,
    tags: ["Wedding Catering", "Live Counters", "Pure Veg"],
  },
  {
    id: "glam-aura-salon",
    name: "Glam Aura Unisex Salon",
    categoryId: "makeup-beauty",
    categoryName: "Makeup & Makeover",
    city: "Nagpur, Maharashtra",
    rating: 4.7,
    reviewCount: 165,
    tagline: "Skin, Hair Spa, Grooming & Party Makeover Experts",
    coverImage:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=80",
    websiteUrl: "https://marketingsetu.com",
    verified: true,
    tags: ["Hair Spa", "Party Makeup", "Skin Care"],
  },
];
