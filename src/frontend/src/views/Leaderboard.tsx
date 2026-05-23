import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Crown,
  MoreVertical,
  Search,
  Shield,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

type TimeRange = "all" | "month" | "week";
type TabType = "connectors" | "earners" | "trending";

interface LeaderProfile {
  id: number;
  name: string;
  role: string;
  city: string;
  connections?: number;
  earnings?: number;
  engagementScore?: number;
  rating?: number;
  category: string;
  isVerified: boolean;
  badges: string[];
}

const CONNECTORS: LeaderProfile[] = [
  {
    id: 1,
    name: "Arjun Mehta",
    role: "Founder & CEO, NexaStack",
    city: "Bangalore",
    connections: 12480,
    category: "Entrepreneur",
    isVerified: true,
    badges: ["Top Networker", "Startup Guru"],
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Venture Partner, Elevation Capital",
    city: "Mumbai",
    connections: 11230,
    category: "Investor",
    isVerified: true,
    badges: ["Super Connector"],
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "CTO, Razorpay",
    city: "Bangalore",
    connections: 9870,
    category: "Tech Leader",
    isVerified: true,
    badges: ["Tech Visionary"],
  },
  {
    id: 4,
    name: "Ananya Krishnan",
    role: "Product Director, Swiggy",
    city: "Bangalore",
    connections: 8540,
    category: "Product",
    isVerified: true,
    badges: ["Community Builder"],
  },
  {
    id: 5,
    name: "Rohit Agarwal",
    role: "Co-Founder, PayFast",
    city: "Delhi",
    connections: 7920,
    category: "Fintech",
    isVerified: false,
    badges: ["Rising Star"],
  },
  {
    id: 6,
    name: "Neha Kapoor",
    role: "Brand Strategist, Self",
    city: "Mumbai",
    connections: 7310,
    category: "Marketing",
    isVerified: true,
    badges: [],
  },
  {
    id: 7,
    name: "Siddharth Rao",
    role: "Angel Investor",
    city: "Hyderabad",
    connections: 6890,
    category: "Investor",
    isVerified: true,
    badges: ["Deal Maker"],
  },
  {
    id: 8,
    name: "Kavita Nair",
    role: "HR Director, Infosys",
    city: "Pune",
    connections: 6450,
    category: "HR",
    isVerified: false,
    badges: [],
  },
  {
    id: 9,
    name: "Amit Joshi",
    role: "Growth Lead, Meesho",
    city: "Bangalore",
    connections: 6120,
    category: "Growth",
    isVerified: true,
    badges: [],
  },
  {
    id: 10,
    name: "Pooja Iyer",
    role: "UX Designer, Figma India",
    city: "Chennai",
    connections: 5780,
    category: "Design",
    isVerified: false,
    badges: [],
  },
  {
    id: 11,
    name: "Rahul Khanna",
    role: "Sales Head, Freshworks",
    city: "Chennai",
    connections: 5430,
    category: "Sales",
    isVerified: true,
    badges: [],
  },
  {
    id: 12,
    name: "Shweta Patel",
    role: "Marketing VP, Lenskart",
    city: "Delhi",
    connections: 5120,
    category: "Marketing",
    isVerified: false,
    badges: [],
  },
  {
    id: 13,
    name: "Aryan Gupta",
    role: "Dev Evangelist, AWS India",
    city: "Bangalore",
    connections: 4890,
    category: "Tech",
    isVerified: true,
    badges: [],
  },
  {
    id: 14,
    name: "Divya Menon",
    role: "EdTech Founder, SkillUp",
    city: "Kochi",
    connections: 4560,
    category: "Education",
    isVerified: false,
    badges: [],
  },
  {
    id: 15,
    name: "Kunal Bhatia",
    role: "VC Analyst, Sequoia",
    city: "Mumbai",
    connections: 4310,
    category: "Finance",
    isVerified: true,
    badges: [],
  },
  {
    id: 16,
    name: "Riya Desai",
    role: "Content Creator, YouTube",
    city: "Surat",
    connections: 4090,
    category: "Creator",
    isVerified: false,
    badges: [],
  },
  {
    id: 17,
    name: "Manish Tiwari",
    role: "Startup Mentor, IIM-A",
    city: "Ahmedabad",
    connections: 3870,
    category: "Mentor",
    isVerified: true,
    badges: [],
  },
  {
    id: 18,
    name: "Sneha Banerjee",
    role: "Journalist, The Ken",
    city: "Kolkata",
    connections: 3640,
    category: "Media",
    isVerified: false,
    badges: [],
  },
  {
    id: 19,
    name: "Vivek Reddy",
    role: "AI Researcher, IIT-M",
    city: "Chennai",
    connections: 3420,
    category: "Research",
    isVerified: true,
    badges: [],
  },
  {
    id: 20,
    name: "Anjali Singh",
    role: "Ops Lead, Zomato",
    city: "Gurugram",
    connections: 3210,
    category: "Operations",
    isVerified: false,
    badges: [],
  },
];

const EARNERS: LeaderProfile[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Venture Partner, Elevation Capital",
    city: "Mumbai",
    earnings: 2840000,
    rating: 4.9,
    category: "Investor",
    isVerified: true,
    badges: ["₹1Cr+ Club"],
  },
  {
    id: 2,
    name: "Arjun Mehta",
    role: "Founder & CEO, NexaStack",
    city: "Bangalore",
    earnings: 2210000,
    rating: 4.8,
    category: "Entrepreneur",
    isVerified: true,
    badges: ["Top Advisor"],
  },
  {
    id: 3,
    name: "Siddharth Rao",
    role: "Angel Investor",
    city: "Hyderabad",
    earnings: 1950000,
    rating: 4.7,
    category: "Investor",
    isVerified: true,
    badges: [],
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "CTO, Razorpay",
    city: "Bangalore",
    earnings: 1620000,
    rating: 4.8,
    category: "Tech Leader",
    isVerified: true,
    badges: ["Certified Expert"],
  },
  {
    id: 5,
    name: "Manish Tiwari",
    role: "Startup Mentor, IIM-A",
    city: "Ahmedabad",
    earnings: 1380000,
    rating: 4.9,
    category: "Mentor",
    isVerified: true,
    badges: [],
  },
  {
    id: 6,
    name: "Neha Kapoor",
    role: "Brand Strategist, Self",
    city: "Mumbai",
    earnings: 1140000,
    rating: 4.6,
    category: "Marketing",
    isVerified: true,
    badges: [],
  },
  {
    id: 7,
    name: "Kunal Bhatia",
    role: "VC Analyst, Sequoia",
    city: "Mumbai",
    earnings: 980000,
    rating: 4.5,
    category: "Finance",
    isVerified: true,
    badges: [],
  },
  {
    id: 8,
    name: "Ananya Krishnan",
    role: "Product Director, Swiggy",
    city: "Bangalore",
    earnings: 870000,
    rating: 4.7,
    category: "Product",
    isVerified: true,
    badges: [],
  },
  {
    id: 9,
    name: "Aryan Gupta",
    role: "Dev Evangelist, AWS India",
    city: "Bangalore",
    earnings: 760000,
    rating: 4.6,
    category: "Tech",
    isVerified: true,
    badges: [],
  },
  {
    id: 10,
    name: "Pooja Iyer",
    role: "UX Designer, Figma India",
    city: "Chennai",
    earnings: 650000,
    rating: 4.8,
    category: "Design",
    isVerified: false,
    badges: [],
  },
  {
    id: 11,
    name: "Rohit Agarwal",
    role: "Co-Founder, PayFast",
    city: "Delhi",
    earnings: 540000,
    rating: 4.4,
    category: "Fintech",
    isVerified: false,
    badges: [],
  },
  {
    id: 12,
    name: "Kavita Nair",
    role: "HR Director, Infosys",
    city: "Pune",
    earnings: 430000,
    rating: 4.3,
    category: "HR",
    isVerified: false,
    badges: [],
  },
  {
    id: 13,
    name: "Divya Menon",
    role: "EdTech Founder, SkillUp",
    city: "Kochi",
    earnings: 380000,
    rating: 4.5,
    category: "Education",
    isVerified: false,
    badges: [],
  },
  {
    id: 14,
    name: "Rahul Khanna",
    role: "Sales Head, Freshworks",
    city: "Chennai",
    earnings: 320000,
    rating: 4.2,
    category: "Sales",
    isVerified: true,
    badges: [],
  },
  {
    id: 15,
    name: "Vivek Reddy",
    role: "AI Researcher, IIT-M",
    city: "Chennai",
    earnings: 280000,
    rating: 4.6,
    category: "Research",
    isVerified: true,
    badges: [],
  },
  {
    id: 16,
    name: "Shweta Patel",
    role: "Marketing VP, Lenskart",
    city: "Delhi",
    earnings: 240000,
    rating: 4.1,
    category: "Marketing",
    isVerified: false,
    badges: [],
  },
  {
    id: 17,
    name: "Amit Joshi",
    role: "Growth Lead, Meesho",
    city: "Bangalore",
    earnings: 190000,
    rating: 4.3,
    category: "Growth",
    isVerified: true,
    badges: [],
  },
  {
    id: 18,
    name: "Riya Desai",
    role: "Content Creator, YouTube",
    city: "Surat",
    earnings: 160000,
    rating: 4.0,
    category: "Creator",
    isVerified: false,
    badges: [],
  },
  {
    id: 19,
    name: "Sneha Banerjee",
    role: "Journalist, The Ken",
    city: "Kolkata",
    earnings: 120000,
    rating: 4.2,
    category: "Media",
    isVerified: false,
    badges: [],
  },
  {
    id: 20,
    name: "Anjali Singh",
    role: "Ops Lead, Zomato",
    city: "Gurugram",
    earnings: 95000,
    rating: 4.1,
    category: "Operations",
    isVerified: false,
    badges: [],
  },
];

const TRENDING: LeaderProfile[] = [
  {
    id: 1,
    name: "Riya Desai",
    role: "Content Creator, YouTube",
    city: "Surat",
    engagementScore: 98400,
    category: "Creator",
    isVerified: false,
    badges: ["Viral Creator", "Trending #1"],
  },
  {
    id: 2,
    name: "Arjun Mehta",
    role: "Founder & CEO, NexaStack",
    city: "Bangalore",
    engagementScore: 87600,
    category: "Entrepreneur",
    isVerified: true,
    badges: ["Thought Leader"],
  },
  {
    id: 3,
    name: "Ananya Krishnan",
    role: "Product Director, Swiggy",
    city: "Bangalore",
    engagementScore: 76200,
    category: "Product",
    isVerified: true,
    badges: ["Top Voice"],
  },
  {
    id: 4,
    name: "Vivek Reddy",
    role: "AI Researcher, IIT-M",
    city: "Chennai",
    engagementScore: 68500,
    category: "Research",
    isVerified: true,
    badges: ["AI Influencer"],
  },
  {
    id: 5,
    name: "Priya Sharma",
    role: "Venture Partner, Elevation Capital",
    city: "Mumbai",
    engagementScore: 61300,
    category: "Investor",
    isVerified: true,
    badges: [],
  },
  {
    id: 6,
    name: "Divya Menon",
    role: "EdTech Founder, SkillUp",
    city: "Kochi",
    engagementScore: 54700,
    category: "Education",
    isVerified: false,
    badges: ["Rising Tide"],
  },
  {
    id: 7,
    name: "Manish Tiwari",
    role: "Startup Mentor, IIM-A",
    city: "Ahmedabad",
    engagementScore: 47900,
    category: "Mentor",
    isVerified: true,
    badges: [],
  },
  {
    id: 8,
    name: "Rohit Agarwal",
    role: "Co-Founder, PayFast",
    city: "Delhi",
    engagementScore: 42100,
    category: "Fintech",
    isVerified: false,
    badges: [],
  },
  {
    id: 9,
    name: "Neha Kapoor",
    role: "Brand Strategist, Self",
    city: "Mumbai",
    engagementScore: 38600,
    category: "Marketing",
    isVerified: true,
    badges: [],
  },
  {
    id: 10,
    name: "Sneha Banerjee",
    role: "Journalist, The Ken",
    city: "Kolkata",
    engagementScore: 34200,
    category: "Media",
    isVerified: false,
    badges: [],
  },
  {
    id: 11,
    name: "Aryan Gupta",
    role: "Dev Evangelist, AWS India",
    city: "Bangalore",
    engagementScore: 30800,
    category: "Tech",
    isVerified: true,
    badges: [],
  },
  {
    id: 12,
    name: "Vikram Singh",
    role: "CTO, Razorpay",
    city: "Bangalore",
    engagementScore: 27400,
    category: "Tech Leader",
    isVerified: true,
    badges: [],
  },
  {
    id: 13,
    name: "Pooja Iyer",
    role: "UX Designer, Figma India",
    city: "Chennai",
    engagementScore: 24600,
    category: "Design",
    isVerified: false,
    badges: [],
  },
  {
    id: 14,
    name: "Kunal Bhatia",
    role: "VC Analyst, Sequoia",
    city: "Mumbai",
    engagementScore: 21900,
    category: "Finance",
    isVerified: true,
    badges: [],
  },
  {
    id: 15,
    name: "Siddharth Rao",
    role: "Angel Investor",
    city: "Hyderabad",
    engagementScore: 19200,
    category: "Investor",
    isVerified: true,
    badges: [],
  },
  {
    id: 16,
    name: "Kavita Nair",
    role: "HR Director, Infosys",
    city: "Pune",
    engagementScore: 16800,
    category: "HR",
    isVerified: false,
    badges: [],
  },
  {
    id: 17,
    name: "Amit Joshi",
    role: "Growth Lead, Meesho",
    city: "Bangalore",
    engagementScore: 14500,
    category: "Growth",
    isVerified: true,
    badges: [],
  },
  {
    id: 18,
    name: "Shweta Patel",
    role: "Marketing VP, Lenskart",
    city: "Delhi",
    engagementScore: 12300,
    category: "Marketing",
    isVerified: false,
    badges: [],
  },
  {
    id: 19,
    name: "Rahul Khanna",
    role: "Sales Head, Freshworks",
    city: "Chennai",
    engagementScore: 10100,
    category: "Sales",
    isVerified: true,
    badges: [],
  },
  {
    id: 20,
    name: "Anjali Singh",
    role: "Ops Lead, Zomato",
    city: "Gurugram",
    engagementScore: 8400,
    category: "Operations",
    isVerified: false,
    badges: [],
  },
];

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1)
    return (
      <div
        className="flex items-center justify-center w-9 h-9 rounded-full shrink-0"
        style={{
          background: "linear-gradient(135deg, #FFD700, #FFA500)",
          boxShadow: "0 0 16px rgba(255,215,0,0.5)",
        }}
      >
        <Crown className="w-4 h-4 text-white" />
      </div>
    );
  if (rank === 2)
    return (
      <div
        className="flex items-center justify-center w-9 h-9 rounded-full shrink-0"
        style={{
          background: "linear-gradient(135deg, #C0C0C0, #A8A8A8)",
          boxShadow: "0 0 12px rgba(192,192,192,0.4)",
        }}
      >
        <span className="text-white font-black text-sm">2</span>
      </div>
    );
  if (rank === 3)
    return (
      <div
        className="flex items-center justify-center w-9 h-9 rounded-full shrink-0"
        style={{
          background: "linear-gradient(135deg, #CD7F32, #A0522D)",
          boxShadow: "0 0 12px rgba(205,127,50,0.4)",
        }}
      >
        <span className="text-white font-black text-sm">3</span>
      </div>
    );
  return (
    <div className="flex items-center justify-center w-9 h-9 rounded-full shrink-0 border border-border/50 bg-muted/30">
      <span className="text-muted-foreground font-bold text-sm">{rank}</span>
    </div>
  );
}

interface ThreeDotsMenuProps {
  profile: LeaderProfile;
}

function ThreeDotsMenu({ profile }: ThreeDotsMenuProps) {
  const [open, setOpen] = useState(false);

  const handleReport = () => {
    setOpen(false);
    toast.warning(
      `Report submitted for ${profile.name}. Our team will review it.`,
    );
  };
  const handleBlock = () => {
    setOpen(false);
    toast.info(
      `${profile.name} has been blocked. You won't see their content anymore.`,
    );
  };

  return (
    <div className="relative">
      <button
        type="button"
        data-ocid="leaderboard.more_options.button"
        onClick={() => setOpen((v) => !v)}
        className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
        aria-label="More options"
      >
        <MoreVertical className="w-4 h-4" />
      </button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setOpen(false)}
            onKeyDown={() => setOpen(false)}
            role="button"
            tabIndex={-1}
            aria-label="Close menu"
          />
          <div
            className="absolute right-0 top-8 z-20 w-40 rounded-xl border border-border/60 overflow-hidden shadow-xl"
            style={{
              background: "oklch(0.15 0.025 280)",
              backdropFilter: "blur(16px)",
            }}
          >
            <button
              type="button"
              data-ocid="leaderboard.report.button"
              onClick={handleReport}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/[0.07] transition-smooth"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              Report User
            </button>
            <button
              type="button"
              data-ocid="leaderboard.block.button"
              onClick={handleBlock}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
            >
              <Shield className="w-3.5 h-3.5 text-destructive" />
              Block User
            </button>
          </div>
        </>
      )}
    </div>
  );
}

interface ConnectorCardProps {
  profile: LeaderProfile;
  rank: number;
}
function ConnectorCard({ profile, rank }: ConnectorCardProps) {
  return (
    <div
      data-ocid={`leaderboard.connectors.item.${rank}`}
      className={cn(
        "relative flex items-center gap-4 p-4 rounded-2xl border transition-smooth hover:scale-[1.01] group",
        rank <= 3
          ? "border-border/80 glass-card"
          : "border-border/40 bg-card/50 hover:bg-card/80",
      )}
      style={
        rank <= 3
          ? {
              boxShadow:
                rank === 1
                  ? "0 0 24px rgba(255,215,0,0.12), 0 4px 16px rgba(0,0,0,0.2)"
                  : rank === 2
                    ? "0 4px 16px rgba(192,192,192,0.08), 0 4px 12px rgba(0,0,0,0.15)"
                    : "0 4px 16px rgba(205,127,50,0.08), 0 4px 12px rgba(0,0,0,0.15)",
            }
          : {}
      }
    >
      <RankBadge rank={rank} />
      <Avatar name={profile.name} size="md" isVerified={profile.isVerified} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-sm text-foreground truncate">
            {profile.name}
          </span>
          {profile.badges.slice(0, 1).map((b) => (
            <Badge
              key={b}
              variant="secondary"
              className="text-[10px] px-1.5 py-0 h-4 shrink-0"
            >
              {b}
            </Badge>
          ))}
        </div>
        <p className="text-xs text-muted-foreground truncate mt-0.5">
          {profile.role} · {profile.city}
        </p>
        <div className="flex items-center gap-1 mt-1">
          <Users className="w-3 h-3 text-primary shrink-0" />
          <span className="text-xs font-bold text-primary">
            {profile.connections?.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-muted-foreground">connections</span>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <Button
          size="sm"
          variant="outline"
          data-ocid={`leaderboard.connect.button.${rank}`}
          className="text-xs h-7 px-3 border-primary/30 text-primary hover:bg-primary/10"
          onClick={() =>
            toast.success(`Connection request sent to ${profile.name}!`)
          }
        >
          Connect
        </Button>
        <ThreeDotsMenu profile={profile} />
      </div>
    </div>
  );
}

interface EarnerCardProps {
  profile: LeaderProfile;
  rank: number;
}
function EarnerCard({ profile, rank }: EarnerCardProps) {
  const fmt = (n: number) => `₹${(n / 100000).toFixed(1)}L`;
  return (
    <div
      data-ocid={`leaderboard.earners.item.${rank}`}
      className={cn(
        "relative flex items-center gap-4 p-4 rounded-2xl border transition-smooth hover:scale-[1.01]",
        rank <= 3
          ? "border-border/80 glass-card"
          : "border-border/40 bg-card/50 hover:bg-card/80",
      )}
      style={
        rank <= 3
          ? {
              boxShadow:
                rank === 1
                  ? "0 0 24px rgba(255,215,0,0.12), 0 4px 16px rgba(0,0,0,0.2)"
                  : "0 4px 12px rgba(0,0,0,0.15)",
            }
          : {}
      }
    >
      <RankBadge rank={rank} />
      <Avatar name={profile.name} size="md" isVerified={profile.isVerified} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-sm text-foreground truncate">
            {profile.name}
          </span>
          {profile.badges.slice(0, 1).map((b) => (
            <Badge
              key={b}
              variant="secondary"
              className="text-[10px] px-1.5 py-0 h-4 shrink-0"
              style={{
                background: "rgba(255,215,0,0.15)",
                color: "#FFD700",
                borderColor: "rgba(255,215,0,0.3)",
              }}
            >
              {b}
            </Badge>
          ))}
        </div>
        <p className="text-xs text-muted-foreground truncate mt-0.5">
          {profile.role} · {profile.city}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs font-bold gradient-text">
            {fmt(profile.earnings ?? 0)}
          </span>
          {profile.rating && (
            <div className="flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-xs text-muted-foreground">
                {profile.rating}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <Button
          size="sm"
          data-ocid={`leaderboard.book.button.${rank}`}
          className="text-xs h-7 px-3 text-white"
          style={{ background: "linear-gradient(135deg, #00C9A7, #0099FF)" }}
          onClick={() =>
            toast.success(`Booking request sent to ${profile.name}!`)
          }
        >
          Book
        </Button>
        <ThreeDotsMenu profile={profile} />
      </div>
    </div>
  );
}

interface TrendingCardProps {
  profile: LeaderProfile;
  rank: number;
}
function TrendingCard({ profile, rank }: TrendingCardProps) {
  const fmtScore = (n: number) =>
    n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);
  return (
    <div
      data-ocid={`leaderboard.trending.item.${rank}`}
      className={cn(
        "relative flex items-center gap-4 p-4 rounded-2xl border transition-smooth hover:scale-[1.01]",
        rank <= 3
          ? "border-border/80 glass-card"
          : "border-border/40 bg-card/50 hover:bg-card/80",
      )}
      style={
        rank <= 3
          ? {
              boxShadow:
                rank === 1
                  ? "0 0 24px rgba(0,201,167,0.15), 0 4px 16px rgba(0,0,0,0.2)"
                  : "0 4px 12px rgba(0,0,0,0.15)",
            }
          : {}
      }
    >
      <RankBadge rank={rank} />
      <Avatar name={profile.name} size="md" isVerified={profile.isVerified} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-sm text-foreground truncate">
            {profile.name}
          </span>
          {profile.badges.slice(0, 1).map((b) => (
            <Badge
              key={b}
              variant="secondary"
              className="text-[10px] px-1.5 py-0 h-4 shrink-0"
              style={{
                background: "rgba(0,201,167,0.12)",
                color: "#00C9A7",
                borderColor: "rgba(0,201,167,0.2)",
              }}
            >
              {b}
            </Badge>
          ))}
        </div>
        <p className="text-xs text-muted-foreground truncate mt-0.5">
          {profile.role} · {profile.city}
        </p>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3 text-primary shrink-0" />
          <span className="text-xs font-bold text-primary">
            {fmtScore(profile.engagementScore ?? 0)}
          </span>
          <span className="text-xs text-muted-foreground">
            engagement score
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <Button
          size="sm"
          variant="outline"
          data-ocid={`leaderboard.trending.connect.button.${rank}`}
          className="text-xs h-7 px-3 border-primary/30 text-primary hover:bg-primary/10"
          onClick={() =>
            toast.success(`Connection request sent to ${profile.name}!`)
          }
        >
          Connect
        </Button>
        <ThreeDotsMenu profile={profile} />
      </div>
    </div>
  );
}

const TIME_RANGE_OPTIONS: { label: string; value: TimeRange }[] = [
  { label: "All Time", value: "all" },
  { label: "This Month", value: "month" },
  { label: "This Week", value: "week" },
];

const TABS: {
  label: string;
  value: TabType;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
}[] = [
  {
    label: "Top Connectors",
    value: "connectors",
    icon: Users,
    desc: "Most connected professionals",
  },
  {
    label: "Top Earners",
    value: "earners",
    icon: Zap,
    desc: "Highest earnings from advisory & services",
  },
  {
    label: "Trending Profiles",
    value: "trending",
    icon: TrendingUp,
    desc: "Most engagement this period",
  },
];

function applyTimeShift(
  data: LeaderProfile[],
  range: TimeRange,
): LeaderProfile[] {
  if (range === "all") return data;
  // Slight shuffle for month/week to simulate different ordering
  const copy = [...data];
  if (range === "month") {
    [copy[3], copy[4]] = [copy[4], copy[3]];
    [copy[6], copy[7]] = [copy[7], copy[6]];
    [copy[11], copy[12]] = [copy[12], copy[11]];
  }
  if (range === "week") {
    [copy[1], copy[2]] = [copy[2], copy[1]];
    [copy[5], copy[6]] = [copy[6], copy[5]];
    [copy[9], copy[10]] = [copy[10], copy[9]];
    [copy[14], copy[15]] = [copy[15], copy[14]];
  }
  return copy;
}

export default function LeaderboardPage() {
  const [tab, setTab] = useState<TabType>("connectors");
  const [timeRange, setTimeRange] = useState<TimeRange>("all");
  const [search, setSearch] = useState("");

  const allData =
    tab === "connectors" ? CONNECTORS : tab === "earners" ? EARNERS : TRENDING;

  const displayData = useMemo(() => {
    const shifted = applyTimeShift(allData, timeRange);
    if (!search.trim()) return shifted;
    const q = search.toLowerCase();
    return shifted.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q),
    );
  }, [allData, timeRange, search]);

  const top3 = displayData.slice(0, 3);

  return (
    <div className="min-h-screen bg-background" data-ocid="leaderboard.page">
      {/* Hero Header */}
      <div
        className="relative overflow-hidden border-b border-border/40"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.13 0.022 280) 0%, oklch(0.16 0.028 175) 50%, oklch(0.13 0.022 280) 100%)",
        }}
      >
        <div className="absolute inset-0 hero-gradient pointer-events-none" />
        <div className="relative px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #FFD700, #FFA500)",
                boxShadow: "0 0 20px rgba(255,215,0,0.3)",
              }}
            >
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-black text-foreground">
                Leaderboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Top performers on INQXN
              </p>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex items-center gap-6 mt-4">
            {[
              { label: "Total Profiles", value: "20,000+" },
              { label: "Active This Week", value: "4,820" },
              { label: "Connections Made", value: "1.2M+" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-base font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 md:px-6 py-6 max-w-4xl mx-auto space-y-5">
        {/* Tabs */}
        <div
          className="flex gap-1 p-1 rounded-xl bg-muted/30 border border-border/40"
          data-ocid="leaderboard.tabs"
        >
          {TABS.map(({ label, value, icon: Icon }) => (
            <button
              key={value}
              type="button"
              data-ocid={`leaderboard.tab.${value}`}
              onClick={() => {
                setTab(value);
                setSearch("");
              }}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold transition-smooth",
                tab === value
                  ? "text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/[0.05]",
              )}
              style={
                tab === value
                  ? { background: "linear-gradient(135deg, #00C9A7, #0099FF)" }
                  : {}
              }
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Controls row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              data-ocid="leaderboard.search_input"
              placeholder="Search by name, role or city…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-card/60 border-border/50 text-sm h-9"
            />
          </div>
          <div
            className="flex gap-1 p-0.5 rounded-lg bg-muted/30 border border-border/40 shrink-0"
            data-ocid="leaderboard.time_range.toggle"
          >
            {TIME_RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                data-ocid={`leaderboard.time_range.${opt.value}`}
                onClick={() => setTimeRange(opt.value)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs font-medium transition-smooth",
                  timeRange === opt.value
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/[0.05]",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Podium section for top 3 */}
        {top3.length > 0 && !search && (
          <div className="grid grid-cols-3 gap-3 mb-2">
            {([top3[1], top3[0], top3[2]] as (LeaderProfile | undefined)[]).map(
              (profile, podiumIdx) => {
                const podiumKey =
                  podiumIdx === 0
                    ? "podium-2nd"
                    : podiumIdx === 1
                      ? "podium-1st"
                      : "podium-3rd";
                if (!profile) return <div key={podiumKey} />;
                const rank = podiumIdx === 1 ? 1 : podiumIdx === 0 ? 2 : 3;
                const heights = ["h-32", "h-40", "h-28"];
                return (
                  <div
                    key={profile.id}
                    className={cn(
                      "flex flex-col items-center justify-end rounded-2xl border border-border/50 glass-card py-3 px-2 gap-2",
                      heights[podiumIdx],
                    )}
                    style={
                      rank === 1
                        ? {
                            boxShadow:
                              "0 0 28px rgba(255,215,0,0.18), 0 4px 20px rgba(0,0,0,0.25)",
                            borderColor: "rgba(255,215,0,0.25)",
                          }
                        : {}
                    }
                  >
                    <Avatar
                      name={profile.name}
                      size={rank === 1 ? "lg" : "md"}
                      isVerified={profile.isVerified}
                    />
                    <div className="text-center min-w-0 w-full">
                      <p className="text-xs font-bold text-foreground truncate">
                        {profile.name.split(" ")[0]}
                      </p>
                      <RankBadge rank={rank} />
                    </div>
                  </div>
                );
              },
            )}
          </div>
        )}

        {/* Full list */}
        {displayData.length === 0 ? (
          <div
            data-ocid="leaderboard.empty_state"
            className="text-center py-16"
          >
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
            <p className="text-muted-foreground text-sm">
              No profiles found for "{search}"
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="text-primary text-sm mt-2 hover:underline"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {displayData.map((profile, idx) => {
              const rank = idx + 1;
              if (tab === "connectors")
                return (
                  <ConnectorCard
                    key={profile.id}
                    profile={profile}
                    rank={rank}
                  />
                );
              if (tab === "earners")
                return (
                  <EarnerCard key={profile.id} profile={profile} rank={rank} />
                );
              return (
                <TrendingCard key={profile.id} profile={profile} rank={rank} />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
