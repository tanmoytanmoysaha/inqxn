import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart2,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Coins,
  Lightbulb,
  MapPin,
  Megaphone,
  Minus,
  Newspaper,
  Plus,
  Radio,
  ShoppingBag,
  TrendingUp,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface CreateOption {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  path: string;
  gradient: string;
  fields: FormField[];
  isGoLive?: boolean;
  isPoll?: boolean;
  successToast?: string;
}

interface FormField {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "date" | "number";
  placeholder: string;
  options?: string[];
  required?: boolean;
}

const CREATE_OPTIONS: CreateOption[] = [
  {
    id: "job",
    title: "Job Posting",
    description: "Post a job opening for your startup",
    icon: Briefcase,
    path: "/jobs",
    gradient: "linear-gradient(135deg, #00C9A7, #3B82F6)",
    successToast: "Job posted successfully!",
    fields: [
      {
        name: "title",
        label: "Job Title",
        type: "text",
        placeholder: "e.g. Senior React Developer",
        required: true,
      },
      {
        name: "company",
        label: "Company",
        type: "text",
        placeholder: "e.g. TechVenture AI",
        required: true,
      },
      {
        name: "type",
        label: "Job Type",
        type: "select",
        placeholder: "Select type",
        options: [
          "Full-time",
          "Part-time",
          "Contract",
          "Internship",
          "Freelance",
        ],
      },
      {
        name: "location",
        label: "Location",
        type: "text",
        placeholder: "e.g. Bangalore or Remote",
      },
      {
        name: "salary",
        label: "Salary Range (₹)",
        type: "text",
        placeholder: "e.g. 12–18 LPA",
      },
      {
        name: "description",
        label: "Job Description",
        type: "textarea",
        placeholder: "Describe responsibilities, skills, and culture...",
      },
    ],
  },
  {
    id: "event",
    title: "Event",
    description: "Organize a startup event or workshop",
    icon: Calendar,
    path: "/events",
    gradient: "linear-gradient(135deg, #F59E0B, #EF4444)",
    successToast: "Event created!",
    fields: [
      {
        name: "title",
        label: "Event Name",
        type: "text",
        placeholder: "e.g. Founder Summit 2026",
        required: true,
      },
      {
        name: "type",
        label: "Event Type",
        type: "select",
        placeholder: "Select type",
        options: ["Online", "Offline", "Hybrid"],
      },
      {
        name: "date",
        label: "Date",
        type: "date",
        placeholder: "",
        required: true,
      },
      {
        name: "location",
        label: "Location / Link",
        type: "text",
        placeholder: "e.g. Mumbai or Zoom link",
      },
      {
        name: "price",
        label: "Ticket Price (₹)",
        type: "number",
        placeholder: "0 for free",
      },
      {
        name: "description",
        label: "About Event",
        type: "textarea",
        placeholder: "What will attendees learn or experience?",
      },
    ],
  },
  {
    id: "knowhow",
    title: "Know-How Post",
    description: "Share expertise or educational content",
    icon: BookOpen,
    path: "/know-how",
    gradient: "linear-gradient(135deg, #8B5CF6, #EC4899)",
    successToast: "Post published!",
    fields: [
      {
        name: "title",
        label: "Post Title",
        type: "text",
        placeholder: "e.g. How to Raise Your First Round",
        required: true,
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        placeholder: "Select category",
        options: [
          "Fundraising",
          "Product",
          "Marketing",
          "Tech",
          "Legal",
          "Leadership",
          "Operations",
        ],
      },
      {
        name: "readTime",
        label: "Estimated Read Time (min)",
        type: "number",
        placeholder: "5",
      },
      {
        name: "content",
        label: "Content",
        type: "textarea",
        placeholder: "Share your knowledge, insights, or tutorial...",
        required: true,
      },
    ],
  },
  {
    id: "advisory",
    title: "Advisory Session",
    description: "Offer expert advisory services",
    icon: Lightbulb,
    path: "/advisory",
    gradient: "linear-gradient(135deg, #F59E0B, #00C9A7)",
    successToast: "Advisory session listed!",
    fields: [
      {
        name: "expertise",
        label: "Area of Expertise",
        type: "text",
        placeholder: "e.g. Product Strategy, Growth Hacking",
        required: true,
      },
      {
        name: "duration",
        label: "Session Duration",
        type: "select",
        placeholder: "Select duration",
        options: ["30 min", "45 min", "60 min", "90 min"],
      },
      {
        name: "rate",
        label: "Rate (₹/session)",
        type: "number",
        placeholder: "e.g. 2500",
        required: true,
      },
      {
        name: "availability",
        label: "Availability",
        type: "text",
        placeholder: "e.g. Weekdays 6–9 PM IST",
      },
      {
        name: "bio",
        label: "Your Advisory Bio",
        type: "textarea",
        placeholder: "Describe your background and what mentees will get...",
      },
    ],
  },
  {
    id: "fundraiser",
    title: "Fundraiser",
    description: "Launch a fundraising campaign",
    icon: Coins,
    path: "/fundraisers",
    gradient: "linear-gradient(135deg, #10B981, #3B82F6)",
    successToast: "Fundraiser launched!",
    fields: [
      {
        name: "title",
        label: "Campaign Title",
        type: "text",
        placeholder: "e.g. Seed Round for HealthAI",
        required: true,
      },
      {
        name: "stage",
        label: "Funding Stage",
        type: "select",
        placeholder: "Select stage",
        options: ["Pre-seed", "Seed", "Series A", "Bridge", "Grant"],
      },
      {
        name: "goal",
        label: "Funding Goal (₹)",
        type: "number",
        placeholder: "e.g. 5000000",
        required: true,
      },
      {
        name: "equity",
        label: "Equity Offered (%)",
        type: "number",
        placeholder: "e.g. 10",
      },
      {
        name: "description",
        label: "Pitch Summary",
        type: "textarea",
        placeholder: "What problem you solve, traction, and why now...",
      },
    ],
  },
  {
    id: "boardroom",
    title: "Boardroom",
    description: "Create a virtual meeting room",
    icon: Trophy,
    path: "/boardroom",
    gradient: "linear-gradient(135deg, #6366F1, #EC4899)",
    successToast: "Boardroom created!",
    fields: [
      {
        name: "name",
        label: "Room Name",
        type: "text",
        placeholder: "e.g. Q2 Strategy Review",
        required: true,
      },
      {
        name: "type",
        label: "Room Type",
        type: "select",
        placeholder: "Select type",
        options: ["Public", "Private", "Invite Only"],
      },
      {
        name: "capacity",
        label: "Max Participants",
        type: "number",
        placeholder: "e.g. 20",
      },
      {
        name: "agenda",
        label: "Meeting Agenda",
        type: "textarea",
        placeholder: "Describe the topics to be discussed...",
      },
    ],
  },
  {
    id: "collab",
    title: "Collab Project",
    description: "Find collaborators for your project",
    icon: Users,
    path: "/collab-hub",
    gradient: "linear-gradient(135deg, #22D3EE, #8B5CF6)",
    successToast: "Collab project posted!",
    fields: [
      {
        name: "title",
        label: "Project Title",
        type: "text",
        placeholder: "e.g. AI-Powered Legal Research Tool",
        required: true,
      },
      {
        name: "roles",
        label: "Roles Needed",
        type: "text",
        placeholder: "e.g. Designer, Backend Dev, ML Engineer",
        required: true,
      },
      {
        name: "commitment",
        label: "Commitment Level",
        type: "select",
        placeholder: "Select commitment",
        options: [
          "Full-time",
          "Part-time (10h/wk)",
          "Weekend project",
          "Volunteer",
        ],
      },
      {
        name: "timeline",
        label: "Timeline",
        type: "text",
        placeholder: "e.g. 3 months to MVP",
      },
      {
        name: "description",
        label: "Project Description",
        type: "textarea",
        placeholder:
          "What you're building, why it matters, what stage you're at...",
      },
    ],
  },
  {
    id: "workstation",
    title: "List a Workstation",
    description:
      "List your office or co-working space (owners only, no brokers)",
    icon: MapPin,
    path: "/workstation",
    gradient: "linear-gradient(135deg, #00C9A7, #22D3EE)",
    successToast: "Workstation listed successfully!",
    fields: [
      {
        name: "name",
        label: "Space Name",
        type: "text",
        placeholder: "e.g. The Founders' Den, Koramangala",
        required: true,
      },
      {
        name: "type",
        label: "Space Type",
        type: "select",
        placeholder: "Select type",
        options: [
          "Private Office",
          "Dedicated Desk",
          "Hot Desk",
          "Meeting Room",
          "Co-working Floor",
          "Virtual Office",
        ],
        required: true,
      },
      {
        name: "city",
        label: "City",
        type: "select",
        placeholder: "Select city",
        options: [
          "Bangalore",
          "Mumbai",
          "Delhi NCR",
          "Hyderabad",
          "Chennai",
          "Pune",
          "Kolkata",
          "Ahmedabad",
          "Other",
        ],
        required: true,
      },
      {
        name: "location",
        label: "Area / Address",
        type: "text",
        placeholder: "e.g. Koramangala 5th Block",
        required: true,
      },
      {
        name: "price",
        label: "Price (₹/month or ₹/day)",
        type: "text",
        placeholder: "e.g. ₹8,000/month or ₹500/day",
        required: true,
      },
      {
        name: "capacity",
        label: "Seats / Capacity",
        type: "number",
        placeholder: "e.g. 10",
      },
      {
        name: "amenities",
        label: "Key Amenities",
        type: "textarea",
        placeholder:
          "e.g. High-speed WiFi, 24/7 access, cafeteria, conference room, parking...",
        required: true,
      },
    ],
  },
  {
    id: "insight",
    title: "Insight Report",
    description: "Publish market research or analysis",
    icon: BarChart3,
    path: "/insights",
    gradient: "linear-gradient(135deg, #F59E0B, #EF4444)",
    successToast: "Insight published!",
    fields: [
      {
        name: "title",
        label: "Report Title",
        type: "text",
        placeholder: "e.g. India SaaS Market 2026",
        required: true,
      },
      {
        name: "sector",
        label: "Sector / Industry",
        type: "text",
        placeholder: "e.g. FinTech, EdTech, HealthTech",
      },
      {
        name: "type",
        label: "Report Type",
        type: "select",
        placeholder: "Select type",
        options: [
          "Market Analysis",
          "Trend Report",
          "Case Study",
          "Survey Results",
          "Investment Thesis",
        ],
      },
      {
        name: "summary",
        label: "Executive Summary",
        type: "textarea",
        placeholder: "Key findings and takeaways...",
        required: true,
      },
    ],
  },
  {
    id: "marketplace",
    title: "Marketplace Listing",
    description: "List a product, service, or tool",
    icon: ShoppingBag,
    path: "/marketplace",
    gradient: "linear-gradient(135deg, #EC4899, #F59E0B)",
    successToast: "Listing created!",
    fields: [
      {
        name: "title",
        label: "Listing Title",
        type: "text",
        placeholder: "e.g. SaaS Startup Toolkit",
        required: true,
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        placeholder: "Select category",
        options: [
          "Software",
          "Service",
          "Template",
          "Course",
          "Hardware",
          "Other",
        ],
      },
      {
        name: "price",
        label: "Price (₹)",
        type: "number",
        placeholder: "0 for free",
      },
      {
        name: "description",
        label: "What You're Offering",
        type: "textarea",
        placeholder:
          "Describe your product/service, benefits, and target user...",
        required: true,
      },
    ],
  },
  {
    id: "exchange",
    title: "Exchange Listing",
    description: "List equity or startup for investment",
    icon: Zap,
    path: "/exchange",
    gradient: "linear-gradient(135deg, #00C9A7, #F59E0B)",
    successToast: "Exchange listing submitted!",
    fields: [
      {
        name: "company",
        label: "Company Name",
        type: "text",
        placeholder: "e.g. NeuralPay Technologies",
        required: true,
      },
      {
        name: "sector",
        label: "Sector",
        type: "text",
        placeholder: "e.g. FinTech, AI, B2B SaaS",
      },
      {
        name: "askPrice",
        label: "Ask Price (₹)",
        type: "number",
        placeholder: "e.g. 5000000",
      },
      {
        name: "equity",
        label: "Equity Dilution (%)",
        type: "number",
        placeholder: "e.g. 12",
      },
      {
        name: "valuation",
        label: "Valuation (₹ Cr)",
        type: "number",
        placeholder: "e.g. 42",
      },
      {
        name: "pitch",
        label: "Investment Thesis",
        type: "textarea",
        placeholder: "Why investors should back you now...",
        required: true,
      },
    ],
  },
  {
    id: "deal",
    title: "Post a Deal",
    description: "List a buy/sell offer, RFQ, or partnership",
    icon: TrendingUp,
    path: "/economy",
    gradient: "linear-gradient(135deg, #00C9A7, #6366F1)",
    successToast: "Deal posted to Economy!",
    fields: [
      {
        name: "title",
        label: "Deal Title",
        type: "text",
        placeholder: "e.g. Cloud Infrastructure Setup for FinTech",
        required: true,
      },
      {
        name: "dealType",
        label: "Deal Type",
        type: "select",
        placeholder: "Select deal type",
        options: ["RFQ", "Buy Offer", "Sell Offer", "Partnership"],
        required: true,
      },
      {
        name: "price",
        label: "Price (₹ or 'Negotiable')",
        type: "text",
        placeholder: "e.g. ₹2,50,000 or Negotiable",
        required: true,
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        placeholder: "Select category",
        options: ["Tech", "Services", "Products", "Consulting", "Other"],
        required: true,
      },
      {
        name: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Describe the deal, scope, and requirements…",
        required: true,
      },
      {
        name: "contactEmail",
        label: "Contact Email",
        type: "text",
        placeholder: "e.g. deals@yourstartup.in",
        required: true,
      },
    ],
  },
  {
    id: "promotion",
    title: "Promotion / Ad",
    description: "Run targeted ads or promotions",
    icon: Megaphone,
    path: "/promotions",
    gradient: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
    successToast: "Campaign launched!",
    fields: [
      {
        name: "title",
        label: "Ad Title",
        type: "text",
        placeholder: "e.g. Launch Special – 40% Off Pro Plan",
        required: true,
      },
      {
        name: "target",
        label: "Target Audience",
        type: "select",
        placeholder: "Select audience",
        options: [
          "Founders",
          "Investors",
          "Freelancers",
          "Students",
          "All Users",
        ],
      },
      {
        name: "budget",
        label: "Daily Budget (₹)",
        type: "number",
        placeholder: "e.g. 500",
        required: true,
      },
      {
        name: "duration",
        label: "Duration (Days)",
        type: "number",
        placeholder: "e.g. 7",
        required: true,
      },
      {
        name: "cta",
        label: "Call to Action",
        type: "text",
        placeholder: "e.g. Sign up free, Book a call",
      },
      {
        name: "description",
        label: "Ad Copy",
        type: "textarea",
        placeholder: "What message should your audience see?",
      },
    ],
  },
  {
    id: "businesspage",
    title: "Business Page",
    description: "Create a discoverable page for your startup or company",
    icon: Building2,
    path: "/business-pages",
    gradient: "linear-gradient(135deg, #00C9A7, #6366F1)",
    successToast: "Business page created!",
    fields: [
      {
        name: "name",
        label: "Company / Startup Name",
        type: "text",
        placeholder: "e.g. QuantumLeap AI",
        required: true,
      },
      {
        name: "tagline",
        label: "Tagline",
        type: "text",
        placeholder: "e.g. Making AI accessible for every Indian business",
        required: true,
      },
      {
        name: "sector",
        label: "Sector",
        type: "select",
        placeholder: "Select sector",
        options: [
          "AI/ML",
          "FinTech",
          "HealthTech",
          "EdTech",
          "LegalTech",
          "AgriTech",
          "CleanTech",
          "SaaS",
          "D2C",
          "DeepTech",
          "Web3",
          "Other",
        ],
        required: true,
      },
      {
        name: "about",
        label: "About the Company",
        type: "textarea",
        placeholder:
          "Describe what you do, your mission, and what makes you unique...",
        required: true,
      },
    ],
  },
  {
    id: "golive",
    title: "Go Live",
    description: "Start a live broadcast to your network",
    icon: Radio,
    path: "/boardroom",
    gradient: "linear-gradient(135deg, #FF3B6B, #FF8C00)",
    isGoLive: true,
    fields: [
      {
        name: "title",
        label: "Stream Title",
        type: "text",
        placeholder: "e.g. Startup Q&A: Ask Me Anything",
        required: true,
      },
    ],
  },
  {
    id: "poll",
    title: "Poll",
    description: "Ask your network a quick question",
    icon: BarChart2,
    path: "/dashboard",
    gradient: "linear-gradient(135deg, #00C9A7, #8B5CF6)",
    isPoll: true,
    successToast: "Poll created and shared to feed!",
    fields: [
      {
        name: "question",
        label: "Poll Question",
        type: "text",
        placeholder: "e.g. What's the biggest challenge for Indian startups?",
        required: true,
      },
    ],
  },
  {
    id: "news",
    title: "Share News",
    description: "Share a business headline or startup insight",
    icon: Newspaper,
    path: "/news",
    gradient: "linear-gradient(135deg, #0ea5e9, #6366F1)",
    successToast: "News post published to the community!",
    fields: [
      {
        name: "headline",
        label: "Headline",
        type: "text",
        placeholder: "e.g. We just raised ₹5 Cr seed from top VCs",
        required: true,
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        placeholder: "Select category",
        options: ["Funding", "Partnership", "Launch", "Market", "Opinion"],
        required: true,
      },
      {
        name: "content",
        label: "Content / Summary",
        type: "textarea",
        placeholder: "Share the full story, insights, or context...",
        required: true,
      },
      {
        name: "source",
        label: "Source / Publication (optional)",
        type: "text",
        placeholder: "e.g. YourStory, Inc42, or leave blank",
      },
    ],
  },
];

interface GlobalCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalStep = "grid" | "form";

function getRequiredFields(option: CreateOption): string[] {
  return option.fields.filter((f) => f.required).map((f) => f.name);
}

function isFormValid(
  option: CreateOption,
  formValues: Record<string, string>,
  pollOptions: { id: string; text: string }[],
): boolean {
  const required = getRequiredFields(option);
  const allRequiredFilled = required.every(
    (name) => (formValues[name] ?? "").trim().length > 0,
  );
  if (option.isPoll) {
    const first2Filled = pollOptions
      .slice(0, 2)
      .every((p) => p.text.trim().length > 0);
    return allRequiredFilled && first2Filled;
  }
  return allRequiredFilled;
}

export function GlobalCreateModal({ isOpen, onClose }: GlobalCreateModalProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState<ModalStep>("grid");
  const [selected, setSelected] = useState<CreateOption | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [pollOptions, setPollOptions] = useState<
    { id: string; text: string }[]
  >([
    { id: "po1", text: "" },
    { id: "po2", text: "" },
  ]);
  const [submitting, setSubmitting] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(
    null,
  );

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => {
        setStep("grid");
        setSelected(null);
        setFormValues({});
        setTouched({});
        setShowAllErrors(false);
        setPollOptions([
          { id: "po1", text: "" },
          { id: "po2", text: "" },
        ]);
        setSubmitting(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Escape always closes the modal entirely
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Auto-focus first field when step changes to form
  useEffect(() => {
    if (step === "form" && firstFieldRef.current) {
      setTimeout(() => firstFieldRef.current?.focus(), 80);
    }
  }, [step]);

  const handleSelect = (option: CreateOption) => {
    setSelected(option);
    setFormValues({});
    setTouched({});
    setShowAllErrors(false);
    setPollOptions([
      { id: "po1", text: "" },
      { id: "po2", text: "" },
    ]);
    setStep("form");
  };

  const handleBack = () => {
    setStep("grid");
    setSelected(null);
  };

  const handleChange = (name: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (name: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const fieldError = (field: FormField): string | null => {
    if (!field.required) return null;
    const val = (formValues[field.name] ?? "").trim();
    if ((touched[field.name] || showAllErrors) && val.length === 0) {
      return `${field.label} is required`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;

    if (!isFormValid(selected, formValues, pollOptions)) {
      setShowAllErrors(true);
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);

    if (selected.isGoLive) {
      const liveId = `demo_${Date.now()}`;
      toast.success("Going Live! 🔴", {
        description: "Your broadcast is starting now.",
      });
      onClose();
      navigate({ to: "/live/$id", params: { id: liveId } });
      return;
    }

    if (selected.isPoll) {
      toast.success(selected.successToast ?? "Poll created!", {
        description: "Your poll is now live in the feed.",
      });
      onClose();
      return;
    }

    if (selected.id === "deal") {
      // Dispatch custom event so Economy page can prepend the new deal
      const newDeal = {
        id: `deal_${Date.now()}`,
        title: formValues.title ?? "",
        seller: "You",
        price: formValues.price ?? "Negotiable",
        description: formValues.description ?? "",
        fullDescription: formValues.description ?? "",
        category: (formValues.category ?? "Other") as
          | "Tech"
          | "Services"
          | "Products"
          | "Consulting"
          | "Other",
        dealType: (formValues.dealType ?? "Sell Offer") as
          | "RFQ"
          | "Buy Offer"
          | "Sell Offer"
          | "Partnership",
        status: "Open" as const,
        contactEmail: formValues.contactEmail ?? "",
        postedDate: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
      window.dispatchEvent(
        new CustomEvent("inqxn:new_deal", { detail: newDeal }),
      );
    }

    if (selected.id === "news") {
      // Dispatch custom event so News page can prepend the new post
      window.dispatchEvent(
        new CustomEvent("news-post-created", {
          detail: {
            headline: formValues.headline ?? "",
            category: formValues.category ?? "Opinion",
            content: formValues.content ?? "",
            source: formValues.source ?? "",
          },
        }),
      );
    }

    toast.success(selected.successToast ?? `${selected.title} created!`, {
      description: "Your content is now live on the platform.",
    });
    onClose();
    navigate({ to: selected.path as "/" });
  };

  if (!isOpen) return null;

  const formValid = selected
    ? isFormValid(selected, formValues, pollOptions)
    : false;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.78)" }}
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      data-ocid="global_create.modal"
      aria-label="Create content"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-white/10 overflow-hidden"
        style={{
          background: "rgba(15, 20, 40, 0.97)",
          backdropFilter: "blur(24px)",
          boxShadow:
            "0 25px 80px rgba(0,0,0,0.65), 0 0 40px rgba(0,201,167,0.08)",
          animation: "slideInUp 0.25s ease-out",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,201,167,0.08), rgba(59,130,246,0.06))",
          }}
        >
          <div className="flex items-center gap-3">
            {step === "form" && (
              <button
                type="button"
                onClick={handleBack}
                data-ocid="global_create.back_button"
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Back to options"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="text-base font-bold text-white">
                {step === "grid"
                  ? "What do you want to create?"
                  : `Create ${selected?.title}`}
              </h2>
              <p className="text-xs text-white/50 mt-0.5">
                {step === "grid"
                  ? "Choose a content type to get started"
                  : selected?.description}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Step indicator */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/40">
              <span
                className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold transition-all ${
                  step === "grid"
                    ? "bg-[#00C9A7] text-white"
                    : "bg-[#00C9A7]/20 text-[#00C9A7]"
                }`}
              >
                {step === "form" ? <CheckCircle2 className="w-3 h-3" /> : "1"}
              </span>
              <span
                className={`w-6 h-px transition-colors ${step === "form" ? "bg-[#00C9A7]/50" : "bg-white/15"}`}
              />
              <span
                className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold transition-all ${
                  step === "form"
                    ? "bg-[#00C9A7] text-white"
                    : "bg-white/10 text-white/30"
                }`}
              >
                2
              </span>
              <span className="ml-1 text-white/30">
                Step {step === "grid" ? "1" : "2"} of 2
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              data-ocid="global_create.close_button"
              className="p-2 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Step 1 — Grid */}
          {step === "grid" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CREATE_OPTIONS.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelect(option)}
                    data-ocid={`global_create.option.${option.id}`}
                    className="group relative flex flex-col items-start gap-2.5 p-4 rounded-xl border border-white/[0.08] text-left transition-all duration-200 hover:border-white/20 hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "rgba(255,255,255,0.06)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "rgba(255,255,255,0.03)";
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: option.gradient }}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white leading-tight">
                        {option.title}
                      </p>
                      <p className="text-xs text-white/50 mt-0.5 leading-snug">
                        {option.description}
                      </p>
                    </div>
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-60 transition-opacity">
                      <span className="text-white/60 text-xs">→</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Step 2 — Form */}
          {step === "form" && selected && (
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              data-ocid="global_create.form"
            >
              {/* Icon header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: selected.gradient }}
                >
                  <selected.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {selected.title}
                  </h3>
                  <p className="text-xs text-white/50">
                    {selected.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selected.fields.map((field, idx) => {
                  const error = fieldError(field);
                  const isFirst = idx === 0;
                  return (
                    <div
                      key={field.name}
                      className={
                        field.type === "textarea" ? "sm:col-span-2" : ""
                      }
                    >
                      <Label className="text-xs font-medium text-white/70 mb-1.5 block">
                        {field.label}
                        {field.required && (
                          <span className="text-red-400 ml-0.5">*</span>
                        )}
                      </Label>

                      {field.type === "textarea" && (
                        <Textarea
                          placeholder={field.placeholder}
                          value={formValues[field.name] ?? ""}
                          onChange={(e) =>
                            handleChange(field.name, e.target.value)
                          }
                          onBlur={() => handleBlur(field.name)}
                          rows={4}
                          data-ocid={`global_create.field.${field.name}`}
                          ref={
                            isFirst
                              ? (el) => {
                                  firstFieldRef.current = el;
                                }
                              : undefined
                          }
                          className={`bg-white/[0.05] border-white/10 text-white placeholder:text-white/30 focus:border-[#00C9A7]/50 resize-none transition-colors ${error ? "border-red-400/60 focus:border-red-400/60" : ""}`}
                        />
                      )}

                      {field.type === "select" && (
                        <select
                          value={formValues[field.name] ?? ""}
                          onChange={(e) => {
                            handleChange(field.name, e.target.value);
                            handleBlur(field.name);
                          }}
                          onBlur={() => handleBlur(field.name)}
                          data-ocid={`global_create.field.${field.name}`}
                          className={`w-full rounded-md border text-sm px-3 py-2 focus:outline-none transition-colors ${error ? "border-red-400/60 bg-red-500/5 text-white" : "border-white/10 bg-white/[0.05] text-white focus:border-[#00C9A7]/50"}`}
                        >
                          <option
                            value=""
                            disabled
                            className="bg-[#0f1428] text-white/50"
                          >
                            {field.placeholder}
                          </option>
                          {field.options?.map((opt) => (
                            <option
                              key={opt}
                              value={opt}
                              className="bg-[#0f1428] text-white"
                            >
                              {opt}
                            </option>
                          ))}
                        </select>
                      )}

                      {(field.type === "text" ||
                        field.type === "number" ||
                        field.type === "date") && (
                        <Input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formValues[field.name] ?? ""}
                          onChange={(e) =>
                            handleChange(field.name, e.target.value)
                          }
                          onBlur={() => handleBlur(field.name)}
                          data-ocid={`global_create.field.${field.name}`}
                          ref={
                            isFirst
                              ? (el) => {
                                  firstFieldRef.current = el;
                                }
                              : undefined
                          }
                          className={`bg-white/[0.05] border-white/10 text-white placeholder:text-white/30 focus:border-[#00C9A7]/50 transition-colors ${error ? "border-red-400/60 focus:border-red-400/60" : ""}`}
                        />
                      )}

                      {error && (
                        <p
                          className="text-xs text-red-400 mt-1 flex items-center gap-1"
                          data-ocid={`global_create.field_error.${field.name}`}
                        >
                          <span>⚠</span> {error}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Poll dynamic options */}
              {selected.isPoll && (
                <div className="sm:col-span-2 space-y-2 mt-2">
                  <Label className="text-xs font-medium text-white/70 block">
                    Poll Options <span className="text-red-400">*</span>
                    <span className="text-white/30 ml-2">(min 2, max 5)</span>
                  </Label>
                  {pollOptions.map((opt, i) => (
                    <div key={opt.id} className="flex gap-2 items-center">
                      <Input
                        type="text"
                        placeholder={`Option ${i + 1}${i < 2 ? " (required)" : " (optional)"}`}
                        value={opt.text}
                        onChange={(e) => {
                          setPollOptions((prev) =>
                            prev.map((p) =>
                              p.id === opt.id
                                ? { ...p, text: e.target.value }
                                : p,
                            ),
                          );
                        }}
                        data-ocid={`global_create.poll_option.${i + 1}`}
                        className={`flex-1 bg-white/[0.05] border-white/10 text-white placeholder:text-white/30 focus:border-[#00C9A7]/50 ${showAllErrors && i < 2 && !opt.text.trim() ? "border-red-400/60" : ""}`}
                      />
                      {i >= 2 && (
                        <button
                          type="button"
                          onClick={() =>
                            setPollOptions((prev) =>
                              prev.filter((p) => p.id !== opt.id),
                            )
                          }
                          data-ocid={`global_create.poll_remove.${i + 1}`}
                          aria-label="Remove option"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors border border-white/10"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                  {showAllErrors &&
                    pollOptions.slice(0, 2).some((p) => !p.text.trim()) && (
                      <p
                        className="text-xs text-red-400 flex items-center gap-1"
                        data-ocid="global_create.poll_options.field_error"
                      >
                        <span>⚠</span> At least 2 poll options are required
                      </p>
                    )}
                  {pollOptions.length < 5 && (
                    <button
                      type="button"
                      onClick={() =>
                        setPollOptions((prev) => [
                          ...prev,
                          { id: `po_${Date.now()}`, text: "" },
                        ])
                      }
                      data-ocid="global_create.poll_add_option"
                      className="flex items-center gap-1.5 text-xs text-[#00C9A7]/70 hover:text-[#00C9A7] transition-colors py-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add another option
                    </button>
                  )}
                </div>
              )}

              {/* Go Live camera hint */}
              {selected.isGoLive && (
                <div
                  className="rounded-xl p-3 flex items-center gap-3"
                  style={{
                    background: "rgba(255,59,107,0.08)",
                    border: "1px solid rgba(255,59,107,0.2)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(255,59,107,0.2)" }}
                  >
                    <Radio className="w-5 h-5 text-red-400 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/80">
                      Camera & Mic Required
                    </p>
                    <p className="text-[11px] text-white/40 mt-0.5">
                      Your browser will ask for permission when the broadcast
                      starts.
                    </p>
                  </div>
                </div>
              )}

              {/* Validation summary */}
              {showAllErrors && !formValid && (
                <div
                  className="rounded-lg px-4 py-3 text-sm text-red-300 flex items-center gap-2"
                  style={{
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.2)",
                  }}
                  data-ocid="global_create.validation_summary"
                >
                  <span>⚠</span>
                  <span>
                    Please fill in all required fields before submitting.
                  </span>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  data-ocid="global_create.cancel_button"
                  className="flex-1 border-white/15 text-white/70 hover:text-white hover:bg-white/[0.07] bg-transparent"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  data-ocid="global_create.submit_button"
                  className="flex-1 text-white font-semibold relative overflow-hidden"
                  style={{
                    background: submitting
                      ? "rgba(0,201,167,0.4)"
                      : "linear-gradient(135deg, #00C9A7, #3B82F6)",
                  }}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Publishing...
                    </span>
                  ) : selected.isGoLive ? (
                    <span className="flex items-center gap-2">
                      <Radio className="w-4 h-4 animate-pulse" />
                      Start Broadcast
                    </span>
                  ) : (
                    `Publish ${selected.title}`
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
