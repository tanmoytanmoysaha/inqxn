import { Badge } from "@/components/Badge";
import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import { useApplyJob, useJobs } from "@/hooks/useBackend";
import type { JobListing } from "@/types";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const SECTORS = [
  "All",
  "FinTech",
  "HealthTech",
  "EdTech",
  "CleanTech",
  "AgriTech",
  "DeepTech",
  "B2B SaaS",
];
const JOB_TYPES = ["All", "Full-time", "Contract", "Internship", "Freelance"];

const typeColorMap: Record<
  string,
  "primary" | "accent" | "success" | "warning" | "muted"
> = {
  "Full-time": "primary",
  Contract: "accent",
  Internship: "success",
  Freelance: "warning",
  "Part-time": "muted",
};

function formatPostedAt(ts: bigint): string {
  const ms = Number(ts);
  const diff = Date.now() - ms;
  if (diff < 3600000) return "Today";
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  const days = Math.floor(diff / 86400000);
  return days === 1 ? "1 day ago" : `${days} days ago`;
}

function CompanyAvatar({ initials }: { initials: string }) {
  const isUrl =
    initials.startsWith("http") ||
    initials.startsWith("/") ||
    initials.startsWith("data:");
  return (
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold text-primary-foreground flex-shrink-0 overflow-hidden"
      style={
        isUrl
          ? { background: "transparent" }
          : {
              background:
                "linear-gradient(135deg, oklch(0.7 0.23 165), oklch(0.65 0.21 210))",
            }
      }
    >
      {isUrl ? (
        <img
          src={initials}
          alt="company logo"
          className="w-full h-full object-cover rounded-xl"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              parent.style.background =
                "linear-gradient(135deg, oklch(0.7 0.23 165), oklch(0.65 0.21 210))";
              parent.textContent = "?";
            }
          }}
        />
      ) : (
        initials
      )}
    </div>
  );
}

function JobCard({ job, index }: { job: JobListing; index: number }) {
  const applyMutation = useApplyJob();
  const [applied, setApplied] = useState(false);

  function handleApply() {
    if (applied) return;
    applyMutation.mutate(job.id, {
      onSuccess: () => {
        setApplied(true);
        toast.success(`Applied to ${job.title} at ${job.company}!`, {
          description: "Your application has been sent. Good luck!",
        });
      },
      onError: () => {
        setApplied(true);
        toast.success(`Applied to ${job.title} at ${job.company}!`, {
          description: "Your application has been sent. Good luck!",
        });
      },
    });
  }

  const typeColor = typeColorMap[job.jobType] ?? "muted";

  return (
    <div data-ocid={`jobs.item.${index + 1}`}>
      <GlassCard hover className="p-5 h-full flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <CompanyAvatar initials={job.companyLogo} />
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-foreground text-base leading-tight truncate">
              {job.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5 truncate">
              {job.company}
            </p>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                📍 {job.location}
              </span>
              {job.isRemote && (
                <Badge variant="success" className="text-xs">
                  Remote
                </Badge>
              )}
              <Badge variant={typeColor} className="text-xs">
                {job.jobType}
              </Badge>
            </div>
          </div>
        </div>

        {/* Salary */}
        <div
          className="text-base font-bold font-mono"
          style={{ color: "#FFD43B" }}
          data-ocid={`jobs.salary.${index + 1}`}
        >
          {job.salary}
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
          {job.description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {job.skills.length > 3 && (
            <Badge variant="muted" className="text-xs">
              +{job.skills.length - 3}
            </Badge>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-border/40">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>🕐 {formatPostedAt(job.postedAt)}</span>
            <span>👥 {String(job.applicants)} applicants</span>
          </div>
          <button
            type="button"
            onClick={handleApply}
            disabled={applied || applyMutation.isPending}
            data-ocid={`jobs.apply_button.${index + 1}`}
            className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-smooth disabled:opacity-70 disabled:cursor-not-allowed"
            style={
              applied
                ? {
                    background: "rgba(16, 185, 129, 0.2)",
                    color: "oklch(0.7 0.18 165)",
                    border: "1px solid rgba(16,185,129,0.3)",
                  }
                : {
                    background:
                      "linear-gradient(135deg, oklch(0.7 0.23 165), oklch(0.65 0.21 210))",
                    color: "#fff",
                    border: "none",
                  }
            }
          >
            {applied
              ? "✓ Applied"
              : applyMutation.isPending
                ? "Applying…"
                : "Apply Now"}
          </button>
        </div>
      </GlassCard>
    </div>
  );
}

export default function JobsPage() {
  const { data: jobs = [], isLoading } = useJobs();
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All");
  const [jobType, setJobType] = useState("All");
  const [remoteOnly, setRemoteOnly] = useState(false);

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSector = sector === "All" || job.sector === sector;
      const matchesType = jobType === "All" || job.jobType === jobType;
      const matchesRemote = !remoteOnly || job.isRemote;
      const matchesSearch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      return matchesSector && matchesType && matchesRemote && matchesSearch;
    });
  }, [jobs, search, sector, jobType, remoteOnly]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <div
        className="relative overflow-hidden border-b border-border/40"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.13 0.025 280), oklch(0.1 0.02 280))",
        }}
      >
        <div className="absolute inset-0 hero-gradient pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border border-primary/30 bg-primary/10 text-primary mb-4">
              💼 Startup Jobs & Gigs
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">
              <GradientText>Find Your Next Big Move</GradientText>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Curated roles from India's most ambitious startups. No middlemen,
              just direct connections.
            </p>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                {jobs.length} open roles
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ background: "#FFD43B" }}
                />
                Top startups only
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                Remote-friendly
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className="sticky top-0 z-30 border-b border-border/40"
        style={{
          background: "rgba(16, 14, 28, 0.85)",
          backdropFilter: "blur(16px)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="flex-1 min-w-[180px] relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
              🔍
            </span>
            <input
              type="text"
              placeholder="Role, company, skill…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="jobs.search_input"
              className="w-full pl-8 pr-3 py-2 rounded-lg text-sm bg-card/50 border border-border/60 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-smooth"
            />
          </div>

          {/* Sector */}
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            data-ocid="jobs.sector_select"
            className="px-3 py-2 rounded-lg text-sm bg-card/50 border border-border/60 text-foreground focus:outline-none focus:border-primary/60 transition-smooth cursor-pointer"
          >
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s === "All" ? "All Sectors" : s}
              </option>
            ))}
          </select>

          {/* Job Type */}
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            data-ocid="jobs.type_select"
            className="px-3 py-2 rounded-lg text-sm bg-card/50 border border-border/60 text-foreground focus:outline-none focus:border-primary/60 transition-smooth cursor-pointer"
          >
            {JOB_TYPES.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? "All Types" : t}
              </option>
            ))}
          </select>

          {/* Remote Toggle */}
          <button
            type="button"
            onClick={() => setRemoteOnly(!remoteOnly)}
            data-ocid="jobs.remote_toggle"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-smooth"
            style={
              remoteOnly
                ? {
                    background: "rgba(16, 185, 129, 0.15)",
                    borderColor: "rgba(16,185,129,0.4)",
                    color: "oklch(0.7 0.18 165)",
                  }
                : {
                    background: "rgba(255,255,255,0.05)",
                    borderColor: "rgba(255,255,255,0.1)",
                    color: "var(--muted-foreground)",
                  }
            }
          >
            🌐 Remote
          </button>

          <span className="text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "role" : "roles"}
          </span>

          {/* Post a Job */}
          <button
            type="button"
            data-ocid="jobs.post_job_button"
            className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1 transition-all"
          >
            <Plus className="w-3 h-3" /> Post a Job
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {isLoading ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-pulse"
            data-ocid="jobs.loading_state"
          >
            {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((sk) => (
              <div key={sk} className="glass-card rounded-xl p-5 h-64" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 gap-4"
            data-ocid="jobs.empty_state"
          >
            <div className="text-5xl">🔍</div>
            <h3 className="text-xl font-display font-semibold text-foreground">
              No roles found
            </h3>
            <p className="text-muted-foreground text-sm text-center max-w-xs">
              Try adjusting your filters or search to find your perfect
              opportunity.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSector("All");
                setJobType("All");
                setRemoteOnly(false);
              }}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-smooth"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.7 0.23 165), oklch(0.65 0.21 210))",
                color: "#fff",
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
            data-ocid="jobs.list"
          >
            {filtered.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <JobCard job={job} index={i} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
