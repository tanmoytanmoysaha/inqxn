import { cn } from "@/lib/utils";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  ChevronDown,
  Coins,
  Compass,
  CreditCard,
  Handshake,
  Heart,
  LayoutDashboard,
  Lightbulb,
  Lock,
  LogOut,
  MailSearch,
  MapPin,
  Medal,
  Megaphone,
  MessageSquare,
  Moon,
  Newspaper,
  Plus,
  ShoppingBag,
  Star,
  Sun,
  TrendingUp,
  Trophy,
  User,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useDemoAuth } from "../contexts/DemoAuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { Avatar } from "./Avatar";
import { GlobalCreateModal } from "./GlobalCreateModal";

const NAV_ITEMS = [
  {
    label: "Feed",
    path: "/dashboard",
    icon: LayoutDashboard,
    badge: undefined as number | undefined,
  },
  { label: "Profile", path: "/profile", icon: User, badge: undefined },
  { label: "Wallet", path: "/wallet", icon: Wallet, badge: undefined },
  { label: "Explore", path: "/explore", icon: Compass, badge: undefined },
  {
    label: "Messages",
    path: "/messages",
    icon: MessageSquare,
    badge: undefined,
  },
  {
    label: "Qmail",
    path: "/qmail",
    icon: MailSearch,
    badge: 2 as number | undefined,
  },
  { label: "Pricing", path: "/pricing", icon: CreditCard, badge: undefined },
];

// Dating, Data, Deals as standalone top-level nav items
const DATING_ITEMS = [
  { label: "Dating", path: "/dating", icon: Heart, locked: false },
  { label: "Data", path: "/data", icon: BarChart3, locked: true },
  { label: "Deals", path: "/deals", icon: Handshake, locked: true },
];

// Standalone Valuation & Rating items (from dissolved Startup Tools)
// Each item uses its own ?tab= search param as the active discriminator.
const STARTUP_ITEMS = [
  {
    label: "Valuation",
    tab: "valuation",
    icon: Calculator,
  },
  {
    label: "Rating",
    tab: "rating",
    icon: Star,
  },
];

const MODULE_ITEMS = [
  { label: "Jobs", path: "/jobs", icon: Briefcase },
  { label: "Events", path: "/events", icon: Calendar },
  { label: "Know-How", path: "/know-how", icon: BookOpen },
  { label: "Advisory", path: "/advisory", icon: Lightbulb },
  { label: "Fundraisers", path: "/fundraisers", icon: Coins },
  { label: "Boardroom", path: "/boardroom", icon: Trophy },
  { label: "Collab Hub", path: "/collab-hub", icon: Users },
  { label: "Insights", path: "/insights", icon: TrendingUp },
  { label: "Marketplace", path: "/marketplace", icon: ShoppingBag },
  { label: "Exchange", path: "/exchange", icon: Zap },
  { label: "News", path: "/news", icon: Newspaper },
  { label: "Promotions", path: "/promotions", icon: Megaphone },
  { label: "Business Pages", path: "/business-pages", icon: Building2 },
  { label: "Leaderboard", path: "/leaderboard", icon: Medal },
];

interface SidebarProps {
  mobile?: boolean;
  onClose?: () => void;
}

export function Sidebar({ mobile, onClose }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { demoUser, logout } = useDemoAuth();
  const [modulesOpen, setModulesOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const handleNav = () => {
    if (mobile && onClose) onClose();
  };

  const isModuleActive = MODULE_ITEMS.some((m) => location.pathname === m.path);

  return (
    <>
      <aside
        className={cn(
          "flex flex-col h-full w-64 sidebar-bg border-r border-border/50",
          mobile && "w-full",
        )}
      >
        {/* Logo */}
        <div className="flex items-center px-5 py-4 border-b border-border/30 shrink-0">
          <img
            src="/assets/images/inqxn-logo.png"
            alt="INQXN"
            className="h-10 w-auto object-contain"
            style={{ filter: "drop-shadow(0 0 8px rgba(0,201,167,0.3))" }}
          />
        </div>

        {/* Scrollable nav area */}
        <div className="flex-1 overflow-y-auto">
          {/* Create Button */}
          <div className="px-3 pt-4 pb-2">
            <button
              type="button"
              data-ocid="nav.create.button"
              onClick={() => setCreateModalOpen(true)}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] group"
              style={{
                background: "linear-gradient(135deg, #00C9A7 0%, #3B82F6 100%)",
                boxShadow: "0 4px 20px rgba(0,201,167,0.3)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 6px 28px rgba(0,201,167,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 4px 20px rgba(0,201,167,0.3)";
              }}
            >
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-90 transition-transform duration-200">
                <Plus className="w-3.5 h-3.5 text-white" />
              </span>
              Create
            </button>
          </div>

          {/* Divider */}
          <div className="px-3 py-1">
            <div
              className="h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(0,201,167,0.15), transparent)",
              }}
            />
          </div>

          {/* Main Nav */}
          <nav className="px-3 py-2 space-y-0.5">
            {NAV_ITEMS.map(({ label, path, icon: Icon, badge }) => {
              const isActive = location.pathname === path;
              const isQmail = path === "/qmail";
              return (
                <Link
                  key={path}
                  to={path}
                  onClick={handleNav}
                  data-ocid={`nav.${label.toLowerCase().replace(/\s+/g, "_")}.link`}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth group",
                    isActive
                      ? "text-white border border-white/10"
                      : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground",
                  )}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(0,201,167,0.22), rgba(0,153,255,0.18))",
                          boxShadow: "inset 0 0 20px rgba(0,201,167,0.08)",
                        }
                      : {}
                  }
                >
                  <Icon
                    className={cn(
                      "w-4 h-4 shrink-0 transition-smooth",
                      isActive
                        ? "text-[#00C9A7]"
                        : isQmail
                          ? "text-[#FFD43B]/70 group-hover:text-[#FFD43B]"
                          : "group-hover:text-foreground",
                    )}
                  />
                  <span className="flex-1">{label}</span>
                  {badge && !isActive && (
                    <span
                      className="shrink-0 min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center text-[10px] font-bold"
                      style={{
                        background: "linear-gradient(135deg, #FFD43B, #FFA500)",
                        color: "#1a1a1a",
                      }}
                      data-ocid="nav.qmail.unread_badge"
                    >
                      {badge}
                    </span>
                  )}
                  {isActive && (
                    <span
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: "#00C9A7" }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Separator before Dating/Data/Deals */}
            <div
              className="h-px my-1"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(0,201,167,0.12), transparent)",
              }}
            />

            {/* Dating, Data, Deals — three independent top-level items */}
            {DATING_ITEMS.map(({ label, path, icon: Icon, locked }) => {
              const isActive = location.pathname === path;
              return (
                <button
                  key={path}
                  type="button"
                  onClick={() => {
                    handleNav();
                    navigate({ to: path });
                  }}
                  data-ocid={`nav.${label.toLowerCase()}.link`}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth group",
                    isActive
                      ? "text-white border border-white/10"
                      : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground",
                  )}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(0,201,167,0.22), rgba(0,153,255,0.18))",
                          boxShadow: "inset 0 0 20px rgba(0,201,167,0.08)",
                        }
                      : {}
                  }
                >
                  <Icon
                    className={cn(
                      "w-4 h-4 shrink-0 transition-smooth",
                      isActive
                        ? "text-[#00C9A7]"
                        : label === "Dating"
                          ? "group-hover:text-rose-400"
                          : "group-hover:text-foreground",
                    )}
                  />
                  <span className="flex-1 text-left">{label}</span>
                  {locked && !isActive && (
                    <span
                      className="flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{
                        background: "oklch(0.78 0.2 50 / 0.15)",
                        color: "oklch(0.75 0.22 50)",
                        border: "1px solid oklch(0.78 0.2 50 / 0.35)",
                      }}
                    >
                      <Lock className="w-2 h-2" />
                      Locked
                    </span>
                  )}
                  {isActive && (
                    <span
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: "#00C9A7" }}
                    />
                  )}
                </button>
              );
            })}

            {/* Separator before Valuation/Rating */}
            <div
              className="h-px my-1"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(0,201,167,0.12), transparent)",
              }}
            />

            {/* Valuation & Rating — standalone items from dissolved Startup Tools */}
            {STARTUP_ITEMS.map(({ label, tab, icon: Icon }) => {
              // Active only when BOTH on /startup-tools AND the matching ?tab= param
              const currentTab =
                new URLSearchParams(location.search).get("tab") ?? "valuation";
              const isActive =
                location.pathname === "/startup-tools" && currentTab === tab;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    handleNav();
                    navigate({ to: `/startup-tools?tab=${tab}` });
                  }}
                  data-ocid={`nav.${label.toLowerCase()}.link`}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth group",
                    isActive
                      ? "text-white border border-white/10"
                      : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground",
                  )}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(0,201,167,0.22), rgba(0,153,255,0.18))",
                          boxShadow: "inset 0 0 20px rgba(0,201,167,0.08)",
                        }
                      : {}
                  }
                >
                  <Icon
                    className={cn(
                      "w-4 h-4 shrink-0 transition-smooth",
                      isActive
                        ? "text-[#00C9A7]"
                        : label === "Rating"
                          ? "group-hover:text-amber-400"
                          : "group-hover:text-foreground",
                    )}
                  />
                  <span className="flex-1 text-left">{label}</span>
                  {isActive && (
                    <span
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: "#00C9A7" }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Modules Section */}
          <div className="px-3 pb-4">
            <div
              className="h-px mb-3"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(0,201,167,0.25), transparent)",
              }}
            />
            <button
              type="button"
              data-ocid="nav.modules.toggle"
              onClick={() => setModulesOpen((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-smooth",
                isModuleActive
                  ? "text-[#00C9A7]"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/[0.05]",
              )}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>Explore Modules</span>
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 ml-auto transition-transform duration-200",
                  modulesOpen && "rotate-180",
                )}
              />
            </button>

            {modulesOpen && (
              <div className="mt-1 space-y-0.5 pl-2">
                {MODULE_ITEMS.map(({ label, path, icon: Icon }, idx) => {
                  const isActive = location.pathname === path;
                  const isCollabHub = path === "/collab-hub";

                  if (isCollabHub) {
                    return (
                      <Link
                        key={path}
                        to={path}
                        onClick={handleNav}
                        data-ocid="nav.collab_hub.link"
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-smooth group",
                          isActive
                            ? "text-white border border-white/10"
                            : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground",
                        )}
                        style={
                          isActive
                            ? {
                                background:
                                  "linear-gradient(135deg, rgba(0,201,167,0.22), rgba(0,153,255,0.18))",
                              }
                            : {}
                        }
                      >
                        <Icon
                          className={cn(
                            "w-3.5 h-3.5 shrink-0",
                            isActive
                              ? "text-[#00C9A7]"
                              : "group-hover:text-foreground",
                          )}
                        />
                        {label}
                        {isActive && (
                          <span
                            className="ml-auto w-1 h-1 rounded-full"
                            style={{ background: "#00C9A7" }}
                          />
                        )}
                      </Link>
                    );
                  }

                  // Workstation — standalone item immediately below Collab Hub
                  const isWorkstationSlot =
                    idx > 0 && MODULE_ITEMS[idx - 1]?.path === "/collab-hub";
                  if (isWorkstationSlot) {
                    const wsActive = location.pathname === "/workstation";
                    return (
                      <div key={`workstation-after-${path}`}>
                        {/* Workstation standalone item */}
                        {(() => {
                          return (
                            <button
                              type="button"
                              onClick={() => {
                                handleNav();
                                navigate({ to: "/workstation" });
                              }}
                              data-ocid="nav.workstation.link"
                              className={cn(
                                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-smooth group",
                                wsActive
                                  ? "text-white border border-white/10"
                                  : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground",
                              )}
                              style={
                                wsActive
                                  ? {
                                      background:
                                        "linear-gradient(135deg, rgba(0,201,167,0.22), rgba(0,153,255,0.18))",
                                    }
                                  : {}
                              }
                            >
                              <MapPin
                                className={cn(
                                  "w-3.5 h-3.5 shrink-0",
                                  wsActive
                                    ? "text-[#00C9A7]"
                                    : "group-hover:text-[#00C9A7]/80",
                                )}
                              />
                              <span className="flex-1 text-left">
                                Workstation
                              </span>
                              {wsActive && (
                                <span
                                  className="ml-auto w-1 h-1 rounded-full"
                                  style={{ background: "#00C9A7" }}
                                />
                              )}
                            </button>
                          );
                        })()}
                        {/* Then render the current module item */}
                        <Link
                          to={path}
                          onClick={handleNav}
                          data-ocid={`nav.module.item.${idx + 1}`}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-smooth group",
                            isActive
                              ? "text-white border border-white/10"
                              : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground",
                          )}
                          style={
                            isActive
                              ? {
                                  background:
                                    "linear-gradient(135deg, rgba(0,201,167,0.22), rgba(0,153,255,0.18))",
                                }
                              : {}
                          }
                        >
                          <Icon
                            className={cn(
                              "w-3.5 h-3.5 shrink-0",
                              isActive
                                ? "text-[#00C9A7]"
                                : "group-hover:text-foreground",
                            )}
                          />
                          {label}
                          {isActive && (
                            <span
                              className="ml-auto w-1 h-1 rounded-full"
                              style={{ background: "#00C9A7" }}
                            />
                          )}
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={path}
                      to={path}
                      onClick={handleNav}
                      data-ocid={`nav.module.item.${idx + 1}`}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-smooth group",
                        isActive
                          ? "text-white border border-white/10"
                          : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground",
                      )}
                      style={
                        isActive
                          ? {
                              background:
                                "linear-gradient(135deg, rgba(0,201,167,0.22), rgba(0,153,255,0.18))",
                            }
                          : {}
                      }
                    >
                      <Icon
                        className={cn(
                          "w-3.5 h-3.5 shrink-0",
                          isActive
                            ? "text-[#00C9A7]"
                            : "group-hover:text-foreground",
                        )}
                      />
                      {label}
                      {isActive && (
                        <span
                          className="ml-auto w-1 h-1 rounded-full"
                          style={{ background: "#00C9A7" }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom area */}
        <div className="px-3 pb-4 space-y-1 border-t border-border/30 pt-3 shrink-0">
          {/* Notifications */}
          <button
            type="button"
            data-ocid="nav.notifications.button"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-white/[0.05] hover:text-foreground transition-smooth group"
          >
            <Bell className="w-4 h-4 shrink-0" />
            Notifications
            <span
              className="ml-auto text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold text-black"
              style={{ background: "#00C9A7" }}
            >
              3
            </span>
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            data-ocid="nav.theme.toggle"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-white/[0.05] hover:text-foreground transition-smooth"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 shrink-0" />
            ) : (
              <Moon className="w-4 h-4 shrink-0" />
            )}
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>

          {/* User card */}
          {demoUser && (
            <div className="mt-2 p-3 rounded-xl glass-card">
              <div className="flex items-center gap-2.5 min-w-0">
                <Avatar
                  name={demoUser.name}
                  size="sm"
                  isVerified={demoUser.isVerified}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-foreground truncate">
                    {demoUser.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {demoUser.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  data-ocid="nav.logout.button"
                  className="shrink-0 p-1 rounded text-muted-foreground hover:text-destructive transition-smooth"
                  aria-label="Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Global Create Modal — rendered outside aside to cover full viewport */}
      <GlobalCreateModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />
    </>
  );
}
