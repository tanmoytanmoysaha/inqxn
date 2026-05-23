import { Badge } from "@/components/Badge";
import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import {
  BookOpen,
  Clock,
  Code2,
  Megaphone,
  Package,
  Play,
  Plus,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";

interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorInitials: string;
  category: "FinTech" | "SaaS" | "DeepTech" | "Marketing" | "Product";
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  price: number | "Free";
  enrolled: string;
  gradientFrom: string;
  gradientTo: string;
  icon: React.ReactNode;
}

const COURSES: Course[] = [
  {
    id: "1",
    title: "Raising Series A",
    instructor: "Priya Sharma",
    instructorInitials: "PS",
    category: "FinTech",
    duration: "6h 30m",
    level: "Advanced",
    rating: 4.8,
    price: 1999,
    enrolled: "1.2K",
    gradientFrom: "#00C9A7",
    gradientTo: "#0099FF",
    icon: <TrendingUp className="w-8 h-8 text-white" />,
  },
  {
    id: "2",
    title: "Building SaaS from 0-1",
    instructor: "Rohit Bansal",
    instructorInitials: "RB",
    category: "SaaS",
    duration: "8h 15m",
    level: "Intermediate",
    rating: 4.9,
    price: 2499,
    enrolled: "890",
    gradientFrom: "#7C3AED",
    gradientTo: "#0099FF",
    icon: <Code2 className="w-8 h-8 text-white" />,
  },
  {
    id: "3",
    title: "AI/ML for Non-Engineers",
    instructor: "Deepak Verma",
    instructorInitials: "DV",
    category: "DeepTech",
    duration: "5h 45m",
    level: "Beginner",
    rating: 4.7,
    price: 1499,
    enrolled: "2.1K",
    gradientFrom: "#0099FF",
    gradientTo: "#7C3AED",
    icon: <Package className="w-8 h-8 text-white" />,
  },
  {
    id: "4",
    title: "Growth Hacking Playbook",
    instructor: "Sneha Reddy",
    instructorInitials: "SR",
    category: "Marketing",
    duration: "4h 20m",
    level: "Intermediate",
    rating: 4.6,
    price: "Free",
    enrolled: "5.4K",
    gradientFrom: "#FF6B6B",
    gradientTo: "#FFD43B",
    icon: <Megaphone className="w-8 h-8 text-white" />,
  },
  {
    id: "5",
    title: "Product-Market Fit Framework",
    instructor: "Amit Agarwal",
    instructorInitials: "AA",
    category: "Product",
    duration: "5h 10m",
    level: "Intermediate",
    rating: 4.8,
    price: 1299,
    enrolled: "1.8K",
    gradientFrom: "#00C9A7",
    gradientTo: "#FFD43B",
    icon: <TrendingUp className="w-8 h-8 text-white" />,
  },
  {
    id: "6",
    title: "Fundraising Masterclass",
    instructor: "Ananya Singh",
    instructorInitials: "AS",
    category: "FinTech",
    duration: "9h 00m",
    level: "Advanced",
    rating: 4.9,
    price: 3499,
    enrolled: "650",
    gradientFrom: "#0099FF",
    gradientTo: "#00C9A7",
    icon: <TrendingUp className="w-8 h-8 text-white" />,
  },
  {
    id: "7",
    title: "Zero-to-IPO Roadmap",
    instructor: "Karthik Iyer",
    instructorInitials: "KI",
    category: "SaaS",
    duration: "10h 30m",
    level: "Advanced",
    rating: 4.7,
    price: 2999,
    enrolled: "430",
    gradientFrom: "#7C3AED",
    gradientTo: "#FF6B6B",
    icon: <Code2 className="w-8 h-8 text-white" />,
  },
  {
    id: "8",
    title: "Build with No Code",
    instructor: "Meera Nair",
    instructorInitials: "MN",
    category: "Product",
    duration: "3h 45m",
    level: "Beginner",
    rating: 4.5,
    price: "Free",
    enrolled: "3.2K",
    gradientFrom: "#FF6B6B",
    gradientTo: "#7C3AED",
    icon: <Package className="w-8 h-8 text-white" />,
  },
];

type CategoryFilter =
  | "All"
  | "FinTech"
  | "SaaS"
  | "DeepTech"
  | "Marketing"
  | "Product";
const CATEGORIES: CategoryFilter[] = [
  "All",
  "FinTech",
  "SaaS",
  "DeepTech",
  "Marketing",
  "Product",
];

const levelVariant: Record<string, "primary" | "accent" | "warning"> = {
  Beginner: "primary",
  Intermediate: "accent",
  Advanced: "warning",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1">
      <Star className="w-3.5 h-3.5 fill-[#FFD43B] text-[#FFD43B]" />
      <span className="text-sm font-semibold" style={{ color: "#FFD43B" }}>
        {rating}
      </span>
    </span>
  );
}

function CourseCard({ course, index }: { course: Course; index: number }) {
  const [enrolled, setEnrolled] = useState(false);

  return (
    <div
      className="opacity-0 animate-[fadeInUp_0.5s_ease_forwards]"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <GlassCard
        hover
        className="overflow-hidden h-full flex flex-col"
        data-ocid={`course.item.${index + 1}`}
      >
        {/* Thumbnail */}
        <div
          className="relative h-36 flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${course.gradientFrom}, ${course.gradientTo})`,
          }}
        >
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            {course.icon}
          </div>
          <div className="absolute top-3 right-3">
            <Badge variant={levelVariant[course.level]}>{course.level}</Badge>
          </div>
          <button
            type="button"
            className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-smooth"
            aria-label="Preview course"
          >
            <Play className="w-3.5 h-3.5 text-white fill-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 gap-3">
          <div>
            <Badge variant="muted" className="mb-2">
              {course.category}
            </Badge>
            <h3 className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2">
              {course.title}
            </h3>
          </div>

          {/* Instructor */}
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{
                background: `linear-gradient(135deg, ${course.gradientFrom}, ${course.gradientTo})`,
              }}
            >
              {course.instructorInitials}
            </div>
            <span className="text-xs text-muted-foreground truncate">
              {course.instructor}
            </span>
          </div>

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {course.enrolled}
            </span>
            <StarRating rating={course.rating} />
          </div>

          {/* Price + Enroll */}
          <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
            <div>
              {course.price === "Free" ? (
                <span className="text-base font-bold text-primary">Free</span>
              ) : (
                <span
                  className="text-base font-bold"
                  style={{ color: "#FFD43B" }}
                >
                  ₹{course.price.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <button
              type="button"
              data-ocid={`course.enroll_button.${index + 1}`}
              onClick={() => setEnrolled(true)}
              disabled={enrolled}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-smooth ${
                enrolled
                  ? "bg-primary/20 text-primary cursor-default"
                  : "text-white hover:opacity-90 hover:scale-105 active:scale-95"
              }`}
              style={
                enrolled
                  ? undefined
                  : { background: "linear-gradient(135deg, #00C9A7, #0099FF)" }
              }
            >
              {enrolled ? "✓ Enrolled" : "Enroll Now"}
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export default function KnowHow() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filtered =
    activeCategory === "All"
      ? COURSES
      : COURSES.filter((c) => c.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative hero-gradient pt-12 pb-8 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            Know-How Marketplace
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            <GradientText>Learn from Founders</GradientText>{" "}
            <span className="text-foreground">Who've Done It</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            Courses and workshops built by operators, investors, and startup
            legends from India's fastest-growing ecosystem.
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-6 mt-6 text-xs text-muted-foreground">
            {[
              { label: "Courses", value: "120+" },
              { label: "Expert Instructors", value: "45+" },
              { label: "Learners", value: "28K+" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-lg font-bold text-foreground font-display">
                  {s.value}
                </div>
                <div>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category filters */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                data-ocid={`knowhow.filter.${cat.toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-smooth border ${
                  activeCategory === cat
                    ? "border-transparent text-white"
                    : "bg-transparent border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
                style={
                  activeCategory === cat
                    ? {
                        background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                      }
                    : undefined
                }
              >
                {cat}
              </button>
            ))}
          </div>
          {/* Add Course button */}
          <button
            type="button"
            data-ocid="knowhow.add_course_button"
            className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1 transition-all"
          >
            <Plus className="w-3 h-3" /> Add Course
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="text-foreground font-semibold">
              {filtered.length}
            </span>{" "}
            courses available
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Sort by:</span>
            <select
              className="bg-card border border-border rounded-lg px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              aria-label="Sort courses"
            >
              <option>Most Popular</option>
              <option>Highest Rated</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div
            data-ocid="knowhow.empty_state"
            className="text-center py-16 text-muted-foreground"
          >
            No courses found in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
