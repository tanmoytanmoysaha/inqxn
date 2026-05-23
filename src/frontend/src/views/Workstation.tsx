import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  AirVent,
  Building2,
  Clock,
  Coffee,
  Lock,
  MapPin,
  Monitor,
  ParkingCircle,
  Printer,
  Search,
  ShieldCheck,
  Star,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GlassCard } from "../components/GlassCard";
import { GradientText } from "../components/GradientText";

// ── Types ────────────────────────────────────────────────────────────────────

type Amenity =
  | "WiFi"
  | "Parking"
  | "Meeting Rooms"
  | "Cafeteria"
  | "24/7 Access"
  | "AC"
  | "Printer"
  | "Locker";

interface CoworkSpace {
  id: string;
  name: string;
  city: string;
  area: string;
  pricePerDay: number;
  pricePerMonth: number;
  rating: number;
  reviewCount: number;
  amenities: Amenity[];
  seatsAvailable: number;
  totalSeats: number;
  ownerName: string;
  ownerVerified: boolean;
  tags: string[];
  highlight: string;
}

// ── Demo Data ────────────────────────────────────────────────────────────────

const SPACES: CoworkSpace[] = [
  {
    id: "1",
    name: "The Launchpad",
    city: "Bangalore",
    area: "Koramangala",
    pricePerDay: 799,
    pricePerMonth: 8999,
    rating: 4.8,
    reviewCount: 142,
    amenities: [
      "WiFi",
      "Meeting Rooms",
      "Cafeteria",
      "AC",
      "Printer",
      "Locker",
    ],
    seatsAvailable: 12,
    totalSeats: 60,
    ownerName: "Rohit Shetty",
    ownerVerified: true,
    tags: ["Startup Friendly", "Event Space"],
    highlight: "Preferred by 40+ funded startups in Koramangala",
  },
  {
    id: "2",
    name: "WorkNest Mumbai",
    city: "Mumbai",
    area: "Bandra Kurla Complex",
    pricePerDay: 1200,
    pricePerMonth: 13500,
    rating: 4.6,
    reviewCount: 98,
    amenities: [
      "WiFi",
      "Parking",
      "Meeting Rooms",
      "Cafeteria",
      "24/7 Access",
      "AC",
      "Printer",
    ],
    seatsAvailable: 5,
    totalSeats: 80,
    ownerName: "Priya Menon",
    ownerVerified: true,
    tags: ["Premium", "24/7"],
    highlight: "BKC's premium address for serious founders",
  },
  {
    id: "3",
    name: "Deskbridge Delhi",
    city: "Delhi",
    area: "Connaught Place",
    pricePerDay: 650,
    pricePerMonth: 7200,
    rating: 4.4,
    reviewCount: 67,
    amenities: ["WiFi", "Meeting Rooms", "AC", "Locker", "Printer"],
    seatsAvailable: 20,
    totalSeats: 50,
    ownerName: "Anil Kapoor",
    ownerVerified: false,
    tags: ["Central Location", "Affordable"],
    highlight: "Steps from CP metro — best connectivity in Delhi NCR",
  },
  {
    id: "4",
    name: "Catalyst Spaces",
    city: "Hyderabad",
    area: "HITEC City",
    pricePerDay: 599,
    pricePerMonth: 6500,
    rating: 4.7,
    reviewCount: 115,
    amenities: [
      "WiFi",
      "Parking",
      "Meeting Rooms",
      "Cafeteria",
      "24/7 Access",
      "AC",
    ],
    seatsAvailable: 8,
    totalSeats: 45,
    ownerName: "Suresh Reddy",
    ownerVerified: true,
    tags: ["Tech Hub", "Parking"],
    highlight: "Right in HITEC City's startup cluster",
  },
  {
    id: "5",
    name: "CoHive Chennai",
    city: "Chennai",
    area: "Anna Nagar",
    pricePerDay: 549,
    pricePerMonth: 5800,
    rating: 4.3,
    reviewCount: 54,
    amenities: ["WiFi", "Meeting Rooms", "AC", "Cafeteria", "Printer"],
    seatsAvailable: 18,
    totalSeats: 40,
    ownerName: "Kavya Iyer",
    ownerVerified: true,
    tags: ["Community", "Events"],
    highlight: "Weekly founder mixers and pitch nights",
  },
  {
    id: "6",
    name: "PuneDesk Pro",
    city: "Pune",
    area: "Viman Nagar",
    pricePerDay: 499,
    pricePerMonth: 5200,
    rating: 4.5,
    reviewCount: 83,
    amenities: [
      "WiFi",
      "Parking",
      "Meeting Rooms",
      "24/7 Access",
      "AC",
      "Locker",
    ],
    seatsAvailable: 25,
    totalSeats: 55,
    ownerName: "Siddharth Joshi",
    ownerVerified: true,
    tags: ["Near Airport", "24/7", "Parking"],
    highlight: "Viman Nagar's most flexible co-working option",
  },
  {
    id: "7",
    name: "Nexus Works",
    city: "Bangalore",
    area: "Indiranagar",
    pricePerDay: 899,
    pricePerMonth: 9800,
    rating: 4.9,
    reviewCount: 201,
    amenities: [
      "WiFi",
      "Parking",
      "Meeting Rooms",
      "Cafeteria",
      "24/7 Access",
      "AC",
      "Printer",
      "Locker",
    ],
    seatsAvailable: 3,
    totalSeats: 70,
    ownerName: "Meera Krishnamurthy",
    ownerVerified: true,
    tags: ["Top Rated", "All Amenities", "24/7"],
    highlight: "Bangalore's most awarded co-working space in 2024",
  },
  {
    id: "8",
    name: "GrowthDesk Noida",
    city: "Delhi",
    area: "Sector 62, Noida",
    pricePerDay: 450,
    pricePerMonth: 4800,
    rating: 4.2,
    reviewCount: 42,
    amenities: ["WiFi", "Parking", "AC", "Cafeteria", "Printer"],
    seatsAvailable: 30,
    totalSeats: 65,
    ownerName: "Rahul Chaudhary",
    ownerVerified: false,
    tags: ["Budget Friendly", "Parking"],
    highlight: "Best value in the NCR region for growing teams",
  },
];

// ── Amenity config ────────────────────────────────────────────────────────────

const AMENITY_ICONS: Record<Amenity, React.ReactNode> = {
  WiFi: <Wifi className="w-3.5 h-3.5" />,
  Parking: <ParkingCircle className="w-3.5 h-3.5" />,
  "Meeting Rooms": <Users className="w-3.5 h-3.5" />,
  Cafeteria: <Coffee className="w-3.5 h-3.5" />,
  "24/7 Access": <Clock className="w-3.5 h-3.5" />,
  AC: <AirVent className="w-3.5 h-3.5" />,
  Printer: <Printer className="w-3.5 h-3.5" />,
  Locker: <Lock className="w-3.5 h-3.5" />,
};

const ALL_AMENITIES: Amenity[] = [
  "WiFi",
  "Parking",
  "Meeting Rooms",
  "Cafeteria",
  "24/7 Access",
  "AC",
  "Printer",
  "Locker",
];

const CITIES = [
  "All Cities",
  "Bangalore",
  "Mumbai",
  "Delhi",
  "Hyderabad",
  "Chennai",
  "Pune",
];

// ── Space Card ────────────────────────────────────────────────────────────────

function SpaceCard({ space, index }: { space: CoworkSpace; index: number }) {
  const occupancyPct = Math.round(
    ((space.totalSeats - space.seatsAvailable) / space.totalSeats) * 100,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      data-ocid={`workstation.space.item.${index + 1}`}
    >
      <GlassCard hover className="p-5 flex flex-col gap-4 h-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-bold text-foreground text-base leading-tight truncate">
              {space.name}
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {space.area}, {space.city}
              </span>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <div
              className="text-base font-display font-bold"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ₹{space.pricePerDay.toLocaleString("en-IN")}
            </div>
            <div className="text-[10px] text-muted-foreground">per day</div>
          </div>
        </div>

        {/* Rating + Owner */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-sm font-bold text-foreground">
                {space.rating}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              ({space.reviewCount} reviews)
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            {space.ownerVerified && (
              <ShieldCheck className="w-3.5 h-3.5 text-[#00C9A7]" />
            )}
            <span className="text-muted-foreground truncate max-w-[120px]">
              {space.ownerName}
            </span>
          </div>
        </div>

        {/* Highlight */}
        <p className="text-xs text-muted-foreground leading-relaxed italic border-l-2 border-primary/30 pl-2.5">
          {space.highlight}
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-1.5">
          {space.amenities.map((a) => (
            <span
              key={a}
              className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-md border font-medium"
              style={{
                background: "rgba(0,201,167,0.07)",
                borderColor: "rgba(0,201,167,0.2)",
                color: "#00C9A7",
              }}
            >
              {AMENITY_ICONS[a]}
              {a}
            </span>
          ))}
        </div>

        {/* Occupancy */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-muted-foreground">
              {space.seatsAvailable} seats available
            </span>
            <span className="text-muted-foreground">{occupancyPct}% full</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-muted/60 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${occupancyPct}%`,
                background:
                  occupancyPct > 80
                    ? "linear-gradient(90deg, #FF6B6B, #FF3B6B)"
                    : "linear-gradient(90deg, #00C9A7, #0099FF)",
              }}
            />
          </div>
        </div>

        {/* Tags */}
        {space.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {space.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-[10px] px-1.5 py-0.5"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* No broker badge + CTA */}
        <div className="mt-auto pt-1 space-y-2">
          <div
            className="flex items-center justify-center gap-1.5 text-[10px] font-bold py-1 rounded-md"
            style={{
              background: "rgba(0,201,167,0.08)",
              color: "#00C9A7",
              border: "1px solid rgba(0,201,167,0.2)",
            }}
          >
            <ShieldCheck className="w-3 h-3" />
            Direct Owner Connection — No Brokers
          </div>
          <button
            type="button"
            data-ocid={`workstation.contact_owner.${index + 1}`}
            className="w-full py-2 rounded-lg text-xs font-bold text-white transition-smooth hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #00C9A7, #0099FF)" }}
          >
            Contact Owner
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function Workstation() {
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [selectedAmenities, setSelectedAmenities] = useState<Amenity[]>([]);

  function toggleAmenity(a: Amenity) {
    setSelectedAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a],
    );
  }

  const filtered = SPACES.filter((s) => {
    const matchSearch =
      search.trim() === "" ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.city.toLowerCase().includes(search.toLowerCase()) ||
      s.area.toLowerCase().includes(search.toLowerCase());
    const matchCity = selectedCity === "All Cities" || s.city === selectedCity;
    const matchAmenities =
      selectedAmenities.length === 0 ||
      selectedAmenities.every((a) => s.amenities.includes(a));
    return matchSearch && matchCity && matchAmenities;
  });

  return (
    <div data-ocid="workstation.page" className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative hero-gradient py-10 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-4 left-1/3 w-72 h-72 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #00C9A7, transparent)",
            }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #0099FF, transparent)",
            }}
          />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-semibold text-primary mb-4">
            <Building2 className="w-3.5 h-3.5" />
            No Brokers. Direct Owner Connections.
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight mb-3">
            <GradientText>Find Your</GradientText>
            <span className="text-foreground"> Perfect Workstation</span>
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto mb-6">
            Discover co-working spaces, private offices, and shared desks across
            India's top startup cities. Connect directly with space owners —
            zero brokerage, zero middlemen.
          </p>

          {/* Search bar */}
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              data-ocid="workstation.search_input"
              type="text"
              placeholder="Search by city, area, or space name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-11 text-sm bg-card/80 border-border/60 focus:border-primary/50 rounded-xl"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 py-5">
        {/* City filter */}
        <div className="flex items-center gap-2 flex-wrap mb-4">
          <span className="text-xs font-semibold text-muted-foreground shrink-0">
            City:
          </span>
          {CITIES.map((city) => (
            <button
              key={city}
              type="button"
              data-ocid={`workstation.city_filter.${city.toLowerCase().replace(/\s+/g, "_")}`}
              onClick={() => setSelectedCity(city)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-smooth border ${
                selectedCity === city
                  ? "text-white border-transparent"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
              style={
                selectedCity === city
                  ? {
                      background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                      border: "none",
                    }
                  : {}
              }
            >
              {city}
            </button>
          ))}
        </div>

        {/* Amenity filter chips */}
        <div className="flex items-center gap-2 flex-wrap mb-6">
          <span className="text-xs font-semibold text-muted-foreground shrink-0">
            Amenities:
          </span>
          {ALL_AMENITIES.map((amenity) => {
            const active = selectedAmenities.includes(amenity);
            return (
              <button
                key={amenity}
                type="button"
                data-ocid={`workstation.amenity_filter.${amenity.toLowerCase().replace(/\s+/g, "_")}`}
                onClick={() => toggleAmenity(amenity)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-smooth border ${
                  active
                    ? "text-white border-transparent"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
                style={
                  active
                    ? {
                        background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                        border: "none",
                      }
                    : {}
                }
              >
                <span
                  className={cn(
                    "transition-colors",
                    active ? "text-white" : "text-muted-foreground",
                  )}
                >
                  {AMENITY_ICONS[amenity]}
                </span>
                {amenity}
              </button>
            );
          })}
          {selectedAmenities.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedAmenities([])}
              className="px-2 py-1 rounded-full text-xs text-muted-foreground hover:text-destructive border border-border/50 hover:border-destructive/40 transition-smooth"
            >
              Clear
            </button>
          )}
        </div>

        {/* Results count + List Your Space CTA */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-muted-foreground">
            <span className="font-bold text-foreground">{filtered.length}</span>{" "}
            spaces found
          </p>
          <Button
            data-ocid="workstation.list_space_button"
            size="sm"
            className="h-8 text-xs font-bold px-4 rounded-xl text-white border-0"
            style={{ background: "linear-gradient(135deg, #00C9A7, #0099FF)" }}
          >
            <Monitor className="w-3.5 h-3.5 mr-1.5" />
            List Your Space
          </Button>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div
            data-ocid="workstation.empty_state"
            className="text-center py-16"
          >
            <Building2 className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm font-medium">
              No spaces match your filters.
            </p>
            <p className="text-muted-foreground/60 text-xs mt-1">
              Try adjusting your search or clearing amenity filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 pb-12">
            {filtered.map((space, i) => (
              <SpaceCard key={space.id} space={space} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// End of file
