import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart2,
  Building2,
  FileText,
  MousePointerClick,
  Save,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { useBusinessAnalytics, useBusinessPage } from "../hooks/useBackend";

type Period = 7 | 30 | 90;
type DashTab = "overview" | "analytics" | "edit" | "settings";

// ── Metric card ────────────────────────────────────────────────────────────────
function MetricCard({
  label,
  value,
  delta,
  icon: Icon,
  ocid,
  accentColor = "#00C9A7",
}: {
  label: string;
  value: string;
  delta: number;
  icon: React.ElementType;
  ocid: string;
  accentColor?: string;
}) {
  const positive = delta >= 0;
  return (
    <div
      className="rounded-2xl border border-border/40 p-5 relative overflow-hidden"
      style={{ background: "rgba(255,255,255,0.03)" }}
      data-ocid={ocid}
    >
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-5"
        style={{ background: accentColor, transform: "translate(30%, -30%)" }}
      />
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
          {label}
        </p>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${accentColor}18` }}
        >
          <Icon className="w-4 h-4" style={{ color: accentColor }} />
        </div>
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p
        className={`text-xs mt-1.5 font-medium flex items-center gap-1 ${positive ? "text-emerald-400" : "text-red-400"}`}
      >
        {positive ? "↑" : "↓"} {Math.abs(delta)}% this period
      </p>
    </div>
  );
}

// ── Custom chart tooltip ───────────────────────────────────────────────────────
function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number; name: string; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl border border-border/50 px-3 py-2 text-xs shadow-xl"
      style={{
        background: "rgba(15, 15, 30, 0.95)",
        backdropFilter: "blur(8px)",
      }}
    >
      <p className="text-muted-foreground mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value.toLocaleString("en-IN")}
        </p>
      ))}
    </div>
  );
}

// ── Edit Page Form ─────────────────────────────────────────────────────────────
function EditPageTab({
  initialName,
  initialTagline,
  initialAbout,
  initialSector,
}: {
  initialName: string;
  initialTagline: string;
  initialAbout: string;
  initialSector: string;
}) {
  const [form, setForm] = useState({
    name: initialName,
    tagline: initialTagline,
    about: initialAbout,
    sector: initialSector,
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    toast.success("Page updated successfully!");
  };

  return (
    <form
      onSubmit={handleSave}
      className="space-y-5 max-w-2xl"
      data-ocid="business_dashboard.edit_form"
    >
      <div
        className="rounded-2xl border border-border/40 p-6 space-y-5"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        <h3 className="text-sm font-bold text-foreground">Page Details</h3>

        <div className="space-y-1.5">
          <Label htmlFor="edit-name">Company Name</Label>
          <Input
            id="edit-name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            data-ocid="business_dashboard.edit_name_input"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="edit-tagline">Tagline</Label>
          <Input
            id="edit-tagline"
            value={form.tagline}
            onChange={(e) =>
              setForm((f) => ({ ...f, tagline: e.target.value }))
            }
            data-ocid="business_dashboard.edit_tagline_input"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="edit-sector">Sector</Label>
          <select
            id="edit-sector"
            value={form.sector}
            onChange={(e) => setForm((f) => ({ ...f, sector: e.target.value }))}
            data-ocid="business_dashboard.edit_sector_select"
            className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {[
              "AI/ML",
              "FinTech",
              "HealthTech",
              "EdTech",
              "DeepTech",
              "CleanTech",
              "LegalTech",
              "AgriTech",
              "SaaS",
              "Other",
            ].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="edit-about">About</Label>
          <Textarea
            id="edit-about"
            rows={5}
            value={form.about}
            onChange={(e) => setForm((f) => ({ ...f, about: e.target.value }))}
            data-ocid="business_dashboard.edit_about_textarea"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={saving}
          className="gap-2 text-white font-semibold"
          style={{ background: "linear-gradient(135deg, #00C9A7, #3B82F6)" }}
          data-ocid="business_dashboard.edit_save_button"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Changes"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            setForm({
              name: initialName,
              tagline: initialTagline,
              about: initialAbout,
              sector: initialSector,
            })
          }
          data-ocid="business_dashboard.edit_reset_button"
        >
          Reset
        </Button>
      </div>
    </form>
  );
}

// ── Settings Tab ───────────────────────────────────────────────────────────────
function SettingsTab() {
  const [notifications, setNotifications] = useState(true);
  const [publicPage, setPublicPage] = useState(true);

  return (
    <div
      className="max-w-2xl space-y-4"
      data-ocid="business_dashboard.settings_panel"
    >
      <div
        className="rounded-2xl border border-border/40 p-6 space-y-4"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        <h3 className="text-sm font-bold text-foreground">
          Visibility & Notifications
        </h3>

        {[
          {
            id: "notif",
            label: "Email Notifications",
            desc: "Get notified when someone follows or engages with your page",
            value: notifications,
            set: setNotifications,
            ocid: "business_dashboard.settings_notifications_toggle",
          },
          {
            id: "public",
            label: "Public Page",
            desc: "Allow anyone on INQXN to discover and follow your page",
            value: publicPage,
            set: setPublicPage,
            ocid: "business_dashboard.settings_public_toggle",
          },
        ].map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 py-3 border-b border-border/30 last:border-0"
          >
            <div>
              <p className="text-sm font-medium text-foreground">
                {item.label}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {item.desc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => item.set((v) => !v)}
              data-ocid={item.ocid}
              className={`w-10 h-6 rounded-full transition-all duration-200 relative ${item.value ? "bg-primary" : "bg-muted"}`}
              aria-label={item.label}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${item.value ? "left-5" : "left-1"}`}
              />
            </button>
          </div>
        ))}
      </div>

      <div
        className="rounded-2xl border border-destructive/30 p-5"
        style={{ background: "rgba(239,68,68,0.04)" }}
      >
        <h3 className="text-sm font-bold text-foreground mb-2">Danger Zone</h3>
        <p className="text-xs text-muted-foreground mb-3">
          Permanently delete this business page and all its data. This action
          cannot be undone.
        </p>
        <Button
          variant="outline"
          className="border-destructive/50 text-destructive hover:bg-destructive/10 text-sm"
          data-ocid="business_dashboard.settings_delete_button"
          onClick={() =>
            toast.error("Delete not available in demo mode. Contact support.")
          }
        >
          Delete Business Page
        </Button>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function BusinessPageDashboardPage() {
  const { id } = useParams({ from: "/business/$id/dashboard" });
  const { data: page, isLoading: pageLoading } = useBusinessPage(id);
  const [period, setPeriod] = useState<Period>(30);
  const [activeTab, setActiveTab] = useState<DashTab>("overview");
  const { data: analytics, isLoading: analyticsLoading } = useBusinessAnalytics(
    id,
    period,
  );
  const navigate = useNavigate();

  if (pageLoading) {
    return (
      <div className="flex-1 p-6 animate-pulse space-y-4 max-w-6xl mx-auto w-full">
        <div className="h-10 w-48 rounded bg-card" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {["m1", "m2", "m3", "m4"].map((k) => (
            <div key={k} className="h-28 rounded-2xl bg-card" />
          ))}
        </div>
      </div>
    );
  }

  if (!page || !page.isOwner) {
    return (
      <div
        className="flex-1 flex items-center justify-center"
        data-ocid="business_dashboard.unauthorized"
      >
        <div className="text-center">
          <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h2 className="text-lg font-semibold mb-2">Access Denied</h2>
          <p className="text-sm text-muted-foreground mb-4">
            You don't have permission to access this dashboard.
          </p>
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/business-pages" })}
          >
            Back to Business Pages
          </Button>
        </div>
      </div>
    );
  }

  // Trim data points for display
  const chartData = analytics?.dataPoints ?? [];
  const sampledData =
    period === 7
      ? chartData
      : period === 30
        ? chartData.filter((_, i) => i % 2 === 0)
        : chartData.filter((_, i) => i % 3 === 0);

  return (
    <div
      className="flex-1 p-4 sm:p-6 max-w-6xl mx-auto w-full space-y-6"
      data-ocid="business_dashboard.page"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/business/$id", params: { id } })}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
            data-ocid="business_dashboard.back_button"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
            style={{ background: page.logoColor }}
          >
            {page.logoInitial}
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">{page.name}</h1>
            <p className="text-xs text-muted-foreground">Business Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/business/$id" params={{ id }}>
            <Button
              variant="outline"
              className="gap-2 text-xs"
              data-ocid="business_dashboard.view_page_button"
            >
              <Building2 className="w-3.5 h-3.5" />
              View Page
            </Button>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 rounded-xl border border-border/50 p-1 bg-card"
        data-ocid="business_dashboard.tabs"
      >
        {(
          [
            { key: "overview", label: "Overview", icon: BarChart2 },
            { key: "analytics", label: "Analytics", icon: TrendingUp },
            { key: "edit", label: "Edit Page", icon: FileText },
            { key: "settings", label: "Settings", icon: Settings },
          ] as { key: DashTab; label: string; icon: React.ElementType }[]
        ).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            data-ocid={`business_dashboard.tab.${key}`}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
              activeTab === key
                ? "text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            style={
              activeTab === key
                ? { background: "linear-gradient(135deg, #00C9A7, #3B82F6)" }
                : {}
            }
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* ── Overview Tab ─────────────────────────────────────────────────── */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Metric Cards */}
          {analyticsLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {["m1", "m2", "m3", "m4"].map((k) => (
                <div
                  key={k}
                  className="h-28 rounded-2xl bg-card animate-pulse"
                />
              ))}
            </div>
          ) : analytics ? (
            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
              data-ocid="business_dashboard.metrics"
            >
              <MetricCard
                label="Impressions"
                value={analytics.totalImpressions.toLocaleString("en-IN")}
                delta={analytics.impressionsDelta}
                icon={BarChart2}
                ocid="business_dashboard.impressions_card"
                accentColor="#00C9A7"
              />
              <MetricCard
                label="Followers"
                value={analytics.followerCount.toLocaleString("en-IN")}
                delta={analytics.followerDelta}
                icon={Users}
                ocid="business_dashboard.followers_card"
                accentColor="#3B82F6"
              />
              <MetricCard
                label="Engagement"
                value={`${analytics.engagementRate}%`}
                delta={analytics.engagementDelta}
                icon={TrendingUp}
                ocid="business_dashboard.engagement_card"
                accentColor="#F59E0B"
              />
              <MetricCard
                label="Clicks"
                value={analytics.totalClicks.toLocaleString("en-IN")}
                delta={analytics.clicksDelta}
                icon={MousePointerClick}
                ocid="business_dashboard.clicks_card"
                accentColor="#8B5CF6"
              />
            </div>
          ) : null}

          {/* Top Posts */}
          {analytics && (
            <div
              className="rounded-2xl border border-border/40 p-5"
              style={{ background: "rgba(255,255,255,0.03)" }}
              data-ocid="business_dashboard.top_posts"
            >
              <h2 className="text-sm font-bold text-foreground mb-4">
                Top Performing Posts
              </h2>
              <div className="space-y-3">
                {analytics.topPosts.map((post, idx) => (
                  <div
                    key={post.id}
                    className="flex items-center gap-4 p-3 rounded-xl border border-border/30 hover:border-border/60 transition-colors"
                    style={{ background: "rgba(255,255,255,0.02)" }}
                    data-ocid={`business_dashboard.top_post.${idx + 1}`}
                  >
                    <span
                      className="text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0"
                      style={{
                        background:
                          idx === 0
                            ? "#F59E0B"
                            : idx === 1
                              ? "#9CA3AF"
                              : "#CD7C2F",
                      }}
                    >
                      {idx + 1}
                    </span>
                    <p className="flex-1 text-sm text-foreground truncate min-w-0">
                      {post.text}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground shrink-0">
                      <span className="flex items-center gap-1">
                        <BarChart2 className="w-3 h-3" />
                        {post.impressions.toLocaleString("en-IN")}
                      </span>
                      <span className="flex items-center gap-1 text-emerald-400">
                        <TrendingUp className="w-3 h-3" />
                        {post.engagement}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Analytics Tab ────────────────────────────────────────────────── */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          {/* Period selector */}
          <div className="flex items-center gap-3">
            <p className="text-sm text-muted-foreground">Period:</p>
            <div className="flex rounded-xl overflow-hidden border border-border/50">
              {([7, 30, 90] as Period[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  data-ocid={`business_dashboard.period.${p}`}
                  className={`px-4 py-1.5 text-xs font-medium transition-all ${
                    period === p
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground bg-card"
                  }`}
                  style={
                    period === p
                      ? {
                          background:
                            "linear-gradient(135deg, #00C9A7, #3B82F6)",
                        }
                      : {}
                  }
                >
                  {p}d
                </button>
              ))}
            </div>
          </div>

          {analyticsLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {["c1", "c2"].map((k) => (
                <div
                  key={k}
                  className="h-64 rounded-2xl bg-card animate-pulse"
                />
              ))}
            </div>
          ) : analytics ? (
            <>
              {/* KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <MetricCard
                  label="Impressions"
                  value={analytics.totalImpressions.toLocaleString("en-IN")}
                  delta={analytics.impressionsDelta}
                  icon={BarChart2}
                  ocid="business_dashboard.analytics_impressions"
                  accentColor="#00C9A7"
                />
                <MetricCard
                  label="Followers"
                  value={analytics.followerCount.toLocaleString("en-IN")}
                  delta={analytics.followerDelta}
                  icon={Users}
                  ocid="business_dashboard.analytics_followers"
                  accentColor="#3B82F6"
                />
                <MetricCard
                  label="Engagement"
                  value={`${analytics.engagementRate}%`}
                  delta={analytics.engagementDelta}
                  icon={TrendingUp}
                  ocid="business_dashboard.analytics_engagement"
                  accentColor="#F59E0B"
                />
                <MetricCard
                  label="Total Clicks"
                  value={analytics.totalClicks.toLocaleString("en-IN")}
                  delta={analytics.clicksDelta}
                  icon={MousePointerClick}
                  ocid="business_dashboard.analytics_clicks"
                  accentColor="#8B5CF6"
                />
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Impressions Line Chart */}
                <div
                  className="rounded-2xl border border-border/40 p-5"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  data-ocid="business_dashboard.impressions_chart"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-sm font-bold text-foreground">
                        Impressions Trend
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Daily reach over {period} days
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {period}d
                    </Badge>
                  </div>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart
                      data={sampledData}
                      margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                      />
                      <XAxis
                        dataKey="day"
                        tick={{ fill: "#6B7280", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v: string) => v.replace("Day ", "D")}
                      />
                      <YAxis
                        tick={{ fill: "#6B7280", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<ChartTooltip />} />
                      <Line
                        type="monotone"
                        dataKey="impressions"
                        name="Impressions"
                        stroke="#00C9A7"
                        strokeWidth={2.5}
                        dot={false}
                        activeDot={{ r: 4, fill: "#00C9A7" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Follower Growth Area Chart */}
                <div
                  className="rounded-2xl border border-border/40 p-5"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  data-ocid="business_dashboard.follower_chart"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-sm font-bold text-foreground">
                        Follower Growth
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        New followers per day
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {period}d
                    </Badge>
                  </div>
                  <ResponsiveContainer width="100%" height={180}>
                    <AreaChart
                      data={sampledData}
                      margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="followerGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#3B82F6"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="#3B82F6"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                      />
                      <XAxis
                        dataKey="day"
                        tick={{ fill: "#6B7280", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v: string) => v.replace("Day ", "D")}
                      />
                      <YAxis
                        tick={{ fill: "#6B7280", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<ChartTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="followerGrowth"
                        name="New Followers"
                        stroke="#3B82F6"
                        strokeWidth={2.5}
                        fill="url(#followerGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Engagement + Clicks Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Engagement Area */}
                <div
                  className="rounded-2xl border border-border/40 p-5"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  data-ocid="business_dashboard.engagement_chart"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-sm font-bold text-foreground">
                        Engagement Rate
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        % of viewers who interact
                      </p>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={160}>
                    <AreaChart
                      data={sampledData}
                      margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="engagementGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#F59E0B"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="#F59E0B"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                      />
                      <XAxis
                        dataKey="day"
                        tick={{ fill: "#6B7280", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v: string) => v.replace("Day ", "D")}
                      />
                      <YAxis
                        tick={{ fill: "#6B7280", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<ChartTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="engagement"
                        name="Engagement"
                        stroke="#F59E0B"
                        strokeWidth={2}
                        fill="url(#engagementGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Clicks Line */}
                <div
                  className="rounded-2xl border border-border/40 p-5"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                  data-ocid="business_dashboard.clicks_chart"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-sm font-bold text-foreground">
                        Click-throughs
                      </h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Daily link & profile clicks
                      </p>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={160}>
                    <LineChart
                      data={sampledData}
                      margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.05)"
                      />
                      <XAxis
                        dataKey="day"
                        tick={{ fill: "#6B7280", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v: string) => v.replace("Day ", "D")}
                      />
                      <YAxis
                        tick={{ fill: "#6B7280", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<ChartTooltip />} />
                      <Line
                        type="monotone"
                        dataKey="clicks"
                        name="Clicks"
                        stroke="#8B5CF6"
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4, fill: "#8B5CF6" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Top Posts Table */}
              <div
                className="rounded-2xl border border-border/40 p-5"
                style={{ background: "rgba(255,255,255,0.03)" }}
                data-ocid="business_dashboard.analytics_top_posts"
              >
                <h2 className="text-sm font-bold text-foreground mb-4">
                  Top Posts · {period}-Day Window
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs text-muted-foreground border-b border-border/30">
                        <th className="pb-3 text-left font-medium">#</th>
                        <th className="pb-3 text-left font-medium">
                          Post Preview
                        </th>
                        <th className="pb-3 text-right font-medium">
                          Impressions
                        </th>
                        <th className="pb-3 text-right font-medium">
                          Engagement
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/20">
                      {analytics.topPosts.map((post, idx) => (
                        <tr
                          key={post.id}
                          className="hover:bg-muted/10 transition-colors"
                          data-ocid={`business_dashboard.analytics_post.${idx + 1}`}
                        >
                          <td className="py-3 pr-3 text-muted-foreground font-bold text-xs">
                            {idx + 1}
                          </td>
                          <td className="py-3 text-foreground max-w-xs">
                            <p className="truncate">{post.text}</p>
                          </td>
                          <td className="py-3 text-right font-semibold text-foreground tabular-nums">
                            {post.impressions.toLocaleString("en-IN")}
                          </td>
                          <td className="py-3 text-right">
                            <span className="text-emerald-400 font-semibold tabular-nums">
                              {post.engagement}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* ── Edit Tab ──────────────────────────────────────────────────────── */}
      {activeTab === "edit" && (
        <EditPageTab
          initialName={page.name}
          initialTagline={page.tagline}
          initialAbout={page.about}
          initialSector={page.sector}
        />
      )}

      {/* ── Settings Tab ─────────────────────────────────────────────────── */}
      {activeTab === "settings" && <SettingsTab />}
    </div>
  );
}
