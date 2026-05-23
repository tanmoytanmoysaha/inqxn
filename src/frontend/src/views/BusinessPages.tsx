import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle,
  MapPin,
  Plus,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useBusinessPages, useCreateBusinessPage } from "../hooks/useBackend";
import type { BusinessPage } from "../types";

const SKELETON_KEYS = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;

const SECTOR_TABS = [
  "All",
  "FinTech",
  "HealthTech",
  "EdTech",
  "DeepTech",
  "AI/ML",
  "CleanTech",
  "LegalTech",
  "AgriTech",
  "Other",
] as const;

const SECTOR_GRADIENT: Record<string, string> = {
  FinTech: "from-teal-500 to-blue-600",
  HealthTech: "from-emerald-500 to-teal-600",
  EdTech: "from-amber-500 to-orange-600",
  LegalTech: "from-orange-500 to-red-600",
  AgriTech: "from-green-500 to-emerald-600",
  CleanTech: "from-sky-500 to-blue-600",
  SaaS: "from-violet-500 to-purple-600",
  DeepTech: "from-pink-500 to-rose-600",
  "AI/ML": "from-indigo-500 to-violet-600",
};

function getSectorGradient(sector: string): string {
  return SECTOR_GRADIENT[sector] ?? "from-teal-500 to-blue-600";
}

function BusinessCard({ page }: { page: BusinessPage }) {
  return (
    <Link
      to="/business/$id"
      params={{ id: page.id }}
      data-ocid={`business_pages.card.${page.id}`}
      className="group block rounded-2xl border border-border/40 overflow-hidden transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5"
      style={{ background: "rgba(255,255,255,0.03)" }}
    >
      {/* Cover */}
      <div className="h-24 relative" style={{ background: page.coverGradient }}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)",
          }}
        />
        <div className="absolute -bottom-5 left-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg border-2 border-background shadow-lg"
            style={{ background: page.logoColor }}
          >
            {page.logoInitial}
          </div>
        </div>
        {page.verified && (
          <div className="absolute top-2 right-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-2 py-0.5 flex items-center gap-1">
            <CheckCircle className="w-3 h-3 text-primary" />
            <span className="text-[10px] text-primary font-medium">
              Verified
            </span>
          </div>
        )}
      </div>

      <div className="pt-8 px-4 pb-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors">
              {page.name}
            </h3>
          </div>
          <Badge variant="secondary" className="text-[10px] shrink-0">
            {page.stage}
          </Badge>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
          {page.tagline}
        </p>

        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {page.location}
          </span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-gradient-to-r ${getSectorGradient(page.sector)} text-white`}
          >
            {page.sector}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="w-3 h-3" />
            <span>{page.followerCount.toLocaleString("en-IN")} followers</span>
          </div>
          <span
            className={`text-xs font-semibold ${page.isFollowing ? "text-primary" : "text-muted-foreground group-hover:text-foreground"} transition-colors`}
          >
            {page.isFollowing ? "✓ Following" : "Follow →"}
          </span>
        </div>
      </div>
    </Link>
  );
}

function CreatePageModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const createMutation = useCreateBusinessPage();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    tagline: "",
    sector: "FinTech",
    about: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.tagline.trim()) return;
    createMutation.mutate(form, {
      onSuccess: (page) => {
        toast.success(`"${page.name}" page created!`);
        onClose();
        navigate({ to: "/business/$id/dashboard", params: { id: page.id } });
      },
      onError: () => toast.error("Failed to create page. Try again."),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-lg"
        data-ocid="business_pages.create_modal"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" />
            Create Business Page
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1">
            <Label htmlFor="bp-name">Company / Startup Name *</Label>
            <Input
              id="bp-name"
              placeholder="e.g. QuantumLeap AI"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              data-ocid="business_pages.create_name_input"
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="bp-tagline">Tagline *</Label>
            <Input
              id="bp-tagline"
              placeholder="One sentence describing what you do"
              value={form.tagline}
              onChange={(e) =>
                setForm((f) => ({ ...f, tagline: e.target.value }))
              }
              data-ocid="business_pages.create_tagline_input"
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="bp-sector">Sector</Label>
            <select
              id="bp-sector"
              value={form.sector}
              onChange={(e) =>
                setForm((f) => ({ ...f, sector: e.target.value }))
              }
              data-ocid="business_pages.create_sector_select"
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {SECTOR_TABS.filter((s) => s !== "All").map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="bp-about">About</Label>
            <Textarea
              id="bp-about"
              placeholder="Tell people about your company, product, and vision..."
              rows={3}
              value={form.about}
              onChange={(e) =>
                setForm((f) => ({ ...f, about: e.target.value }))
              }
              data-ocid="business_pages.create_about_textarea"
            />
          </div>
          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-ocid="business_pages.create_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 text-white font-semibold"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #3B82F6)",
              }}
              disabled={createMutation.isPending}
              data-ocid="business_pages.create_submit_button"
            >
              {createMutation.isPending ? "Creating..." : "Create Page"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function BusinessPagesPage() {
  const { data: pages = [], isLoading } = useBusinessPages();
  const [search, setSearch] = useState("");
  const [activeSector, setActiveSector] = useState<string>("All");
  const [showCreate, setShowCreate] = useState(false);

  const filtered = pages.filter((p) => {
    const matchesSector = activeSector === "All" || p.sector === activeSector;
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sector.toLowerCase().includes(search.toLowerCase()) ||
      p.tagline.toLowerCase().includes(search.toLowerCase());
    return matchesSector && matchesSearch;
  });

  const featured = filtered.filter((p) => p.verified).slice(0, 3);

  return (
    <div
      className="flex-1 p-6 space-y-6 max-w-7xl mx-auto w-full"
      data-ocid="business_pages.page"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            Business Pages
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Discover and follow startups, companies, and organizations shaping
            India's future
          </p>
        </div>
        <Button
          onClick={() => setShowCreate(true)}
          className="text-white font-semibold gap-2"
          style={{ background: "linear-gradient(135deg, #00C9A7, #3B82F6)" }}
          data-ocid="business_pages.create_button"
        >
          <Plus className="w-4 h-4" />
          Create Page
        </Button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search business pages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="business_pages.search_input"
            className="pl-9 bg-card border-border/50"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {SECTOR_TABS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setActiveSector(s)}
              data-ocid={`business_pages.filter.${s.toLowerCase().replace(/\//g, "-")}`}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                activeSector === s
                  ? "text-white"
                  : "bg-card border border-border/50 text-muted-foreground hover:text-foreground"
              }`}
              style={
                activeSector === s
                  ? { background: "linear-gradient(135deg, #00C9A7, #3B82F6)" }
                  : {}
              }
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        <span>
          <strong className="text-foreground">{pages.length}</strong> companies
        </span>
        <span>
          <strong className="text-foreground">
            {pages.filter((p) => p.verified).length}
          </strong>{" "}
          verified
        </span>
        <span>
          <strong className="text-foreground">
            {pages
              .reduce((s, p) => s + p.followerCount, 0)
              .toLocaleString("en-IN")}
          </strong>{" "}
          total followers
        </span>
      </div>

      {/* Featured */}
      {featured.length > 0 && activeSector === "All" && !search && (
        <section data-ocid="business_pages.featured_section">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            Featured & Verified
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((page) => (
              <BusinessCard key={page.id} page={page} />
            ))}
          </div>
        </section>
      )}

      {/* All pages */}
      <section data-ocid="business_pages.all_section">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
          <Building2 className="w-4 h-4" />
          {activeSector === "All" && !search
            ? "All Pages"
            : `${filtered.length} result${filtered.length !== 1 ? "s" : ""}`}
        </h2>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKELETON_KEYS.map((k) => (
              <div key={k} className="h-48 rounded-2xl bg-card animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="rounded-2xl border border-border/40 p-12 text-center"
            data-ocid="business_pages.empty_state"
            style={{ background: "rgba(255,255,255,0.02)" }}
          >
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="text-base font-semibold text-foreground mb-1">
              No pages found
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {search
                ? "Try a different search term"
                : "Be the first to create a business page in this sector"}
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setActiveSector("All");
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((page, idx) => (
              <div key={page.id} data-ocid={`business_pages.item.${idx + 1}`}>
                <BusinessCard page={page} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA banner */}
      <div
        className="rounded-2xl p-6 flex items-center justify-between gap-4 flex-wrap border border-primary/20"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,201,167,0.08), rgba(59,130,246,0.06))",
        }}
        data-ocid="business_pages.cta_section"
      >
        <div>
          <h3 className="text-base font-bold text-foreground">
            Ready to create your business page?
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Reach thousands of founders, investors, and collaborators on INQXN
          </p>
        </div>
        <Button
          onClick={() => setShowCreate(true)}
          className="text-white font-semibold gap-2 shrink-0"
          style={{ background: "linear-gradient(135deg, #00C9A7, #3B82F6)" }}
          data-ocid="business_pages.cta_button"
        >
          <Plus className="w-4 h-4" />
          Get Started
        </Button>
      </div>

      <CreatePageModal open={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
}
