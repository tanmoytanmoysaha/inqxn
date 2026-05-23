import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  Coins,
  Compass,
  Crown,
  Heart,
  Lightbulb,
  MessageSquare,
  Moon,
  Play,
  Rocket,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "../components/Badge";
import { useDemoAuth } from "../contexts/DemoAuthContext";
import { useTheme } from "../contexts/ThemeContext";

// ── Network animation canvas ──────────────────────────────────────────────────

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;
    const COUNT = 55;
    const MAX_DIST = 140;

    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 2 + 1.5,
    }));

    let raf: number;

    const draw = () => {
      ctx.clearRect(0, 0, W(), H());

      // Draw connections — teal-to-blue gradient
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.35;
            ctx.beginPath();
            const grad = ctx.createLinearGradient(
              particles[i].x,
              particles[i].y,
              particles[j].x,
              particles[j].y,
            );
            grad.addColorStop(0, `rgba(0, 201, 167, ${alpha})`);
            grad.addColorStop(1, `rgba(0, 153, 255, ${alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const p of particles) {
        ctx.beginPath();
        const nodeGrad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius * 2,
        );
        nodeGrad.addColorStop(0, "rgba(0, 201, 167, 0.9)");
        nodeGrad.addColorStop(1, "rgba(0, 153, 255, 0)");
        ctx.fillStyle = nodeGrad;
        ctx.arc(p.x, p.y, p.radius * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = "rgba(0, 220, 180, 0.85)";
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update positions
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W()) p.vx *= -1;
        if (p.y < 0 || p.y > H()) p.vy *= -1;
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60"
      aria-label="Network visualization"
    />
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Heart,
    label: "Business Dating",
    desc: "AI-powered connections with investors, co-founders & collaborators",
    color: "from-[#00C9A7]/20 to-[#0099FF]/20",
    iconColor: "#00C9A7",
  },
  {
    icon: MessageSquare,
    label: "Monetized Messaging",
    desc: "Charge for your time — paid DMs, audio & video calls at your rate",
    color: "from-[#0099FF]/20 to-cyan-500/20",
    iconColor: "#0099FF",
  },
  {
    icon: TrendingUp,
    label: "Funding Network",
    desc: "Direct access to 1,200+ active VCs, angels & family offices in India",
    color: "from-[#FFD43B]/20 to-[#FFA500]/20",
    iconColor: "#FFD43B",
  },
  {
    icon: Compass,
    label: "10 Advanced Modules",
    desc: "Jobs, Events, Boardroom, Marketplace, Know-How & more — all in one",
    color: "from-[#00C9A7]/20 to-[#0099FF]/20",
    iconColor: "#00C9A7",
  },
  {
    icon: Shield,
    label: "Verified Profiles",
    desc: "KYC-verified founders, authenticated investors, confirmed startups",
    color: "from-[#FFA500]/20 to-[#FFD43B]/20",
    iconColor: "#FFA500",
  },
  {
    icon: Users,
    label: "Startup Community",
    desc: "50K+ Gen Z entrepreneurs building the next unicorns together",
    color: "from-[#0099FF]/20 to-[#00C9A7]/20",
    iconColor: "#0099FF",
  },
];

const STATS = [
  { label: "Founders & Investors", value: "50K+" },
  { label: "Matches Made", value: "12K+" },
  { label: "Deals Closed", value: "₹120Cr+" },
  { label: "Power Modules", value: "10" },
];

const MODULES = [
  { icon: Briefcase, label: "Jobs" },
  { icon: Calendar, label: "Events" },
  { icon: BookOpen, label: "Know-How" },
  { icon: Lightbulb, label: "Advisory" },
  { icon: Coins, label: "Fundraisers" },
  { icon: Trophy, label: "Boardroom" },
  { icon: Users, label: "Collab Hub" },
  { icon: TrendingUp, label: "Insights" },
  { icon: ShoppingBag, label: "Marketplace" },
  { icon: Zap, label: "Exchange" },
];

const SOCIAL_PROOF_INITIALS = ["AM", "PS", "RK", "NK", "VB"];

const PRICING_TEASER = [
  {
    name: "Plus",
    price: "₹99",
    color: "#3B82F6",
    border: "rgba(59,130,246,0.35)",
    icon: Zap,
    perks: ["50 connections", "Basic feeds", "View events"],
    popular: false,
  },
  {
    name: "Pro",
    price: "₹499",
    color: "#00C9A7",
    border: "rgba(0,201,167,0.5)",
    icon: Star,
    perks: ["500 connections", "Create events", "Book advisory"],
    popular: true,
  },
  {
    name: "Premium",
    price: "₹1,499",
    color: "#A855F7",
    border: "rgba(168,85,247,0.35)",
    icon: Rocket,
    perks: ["5,000 connections", "Host events", "Sell on Know-How"],
    popular: false,
  },
  {
    name: "Prime",
    price: "₹2,499",
    color: "#FFD43B",
    border: "rgba(255,212,59,0.4)",
    icon: Crown,
    perks: ["Unlimited everything", "10% comm. on calls", "₹15K ad credit"],
    popular: false,
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function Landing() {
  const navigate = useNavigate();
  const { setDemoMode } = useDemoAuth();
  const { theme, toggleTheme } = useTheme();
  const [heroVisible, setHeroVisible] = useState(false);
  const [featuresVisible, setFeaturesVisible] = useState(false);
  const featuresRef = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = featuresRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setFeaturesVisible(true);
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleDemoLogin = () => {
    setDemoMode(true);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      {/* Ambient background glows — teal-to-blue */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% -5%, rgba(0,201,167,0.18), transparent 70%), radial-gradient(ellipse 40% 35% at 80% 60%, rgba(0,153,255,0.12), transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* ── Header ── */}
      <header className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-white/[0.07] glass-card">
        <div className="flex items-center">
          <img
            src="/assets/images/inqxn-logo.png"
            alt="INQXN"
            className="h-10 w-auto object-contain"
            style={{ filter: "drop-shadow(0 0 8px rgba(0,201,167,0.35))" }}
          />
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {["Features", "Modules"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
            >
              {item}
            </a>
          ))}
          <Link
            to="/pricing"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
          >
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            data-ocid="landing.theme.toggle"
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <Button
            variant="outline"
            size="sm"
            data-ocid="landing.signin.button"
            className="hidden sm:flex border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20 bg-transparent"
          >
            Sign in
          </Button>
          <Button
            size="sm"
            data-ocid="landing.demo.primary_button"
            onClick={handleDemoLogin}
            className="text-white border-0 hover:opacity-90 hover:shadow-lg transition-smooth font-semibold"
            style={{
              background: "linear-gradient(135deg, #00C9A7, #0099FF)",
              boxShadow: "0 4px 14px rgba(0,201,167,0.3)",
            }}
          >
            <Play className="w-3.5 h-3.5 mr-1.5" />
            Demo Login
          </Button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative flex-1 flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 min-h-[92vh] overflow-hidden">
        <NetworkCanvas />

        {/* Decorative rings — teal hue */}
        <div
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
          role="presentation"
        >
          <div
            className="w-[640px] h-[640px] rounded-full"
            style={{
              border: "1px solid rgba(0,201,167,0.1)",
              boxShadow: "0 0 120px 20px rgba(0,201,167,0.06)",
            }}
          />
          <div
            className="absolute w-[420px] h-[420px] rounded-full"
            style={{ border: "1px solid rgba(0,153,255,0.12)" }}
          />
        </div>

        <div
          className="relative z-10 max-w-4xl mx-auto"
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-semibold mb-8"
            style={{
              border: "1px solid rgba(0,201,167,0.3)",
              color: "#00C9A7",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: "#00C9A7" }} />
            India&apos;s #1 Business Dating-Data-Deal Platform
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
          </div>

          {/* Main headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tighter mb-5">
            <span
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              India&apos;s Quick
            </span>{" "}
            <span className="text-foreground">&amp;</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #0099FF, #00C9A7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Xtreme Networks
            </span>
          </h1>

          {/* Sub-headline */}
          <p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{
              opacity: heroVisible ? 1 : 0,
              transition: "opacity 0.7s ease 0.2s",
            }}
          >
            INQXN is where India&apos;s next generation of founders, investors,
            and creators meet, build, and monetize — all in one powerful
            platform.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap items-center justify-center gap-4 mb-10"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.7s ease 0.35s, transform 0.7s ease 0.35s",
            }}
          >
            <Button
              size="lg"
              data-ocid="landing.demo.hero_button"
              onClick={handleDemoLogin}
              className="relative overflow-hidden text-white border-0 hover:opacity-90 transition-smooth font-bold px-8 text-base h-13 hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                boxShadow: "0 8px 30px rgba(0,201,167,0.35)",
              }}
            >
              <Zap className="w-4 h-4 mr-2" />
              Try Demo Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-ocid="landing.waitlist.button"
              onClick={() =>
                document
                  .getElementById("modules")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="border-white/10 text-foreground hover:bg-white/[0.06] hover:border-white/20 h-13 font-semibold bg-transparent"
            >
              Explore Modules
            </Button>
          </div>

          {/* Social proof */}
          <div
            className="flex items-center justify-center flex-wrap gap-3"
            style={{
              opacity: heroVisible ? 1 : 0,
              transition: "opacity 0.7s ease 0.5s",
            }}
          >
            <div className="flex -space-x-2">
              {SOCIAL_PROOF_INITIALS.map((init, i) => (
                <div
                  key={init}
                  className="w-8 h-8 rounded-full border-2 border-background flex items-center justify-center text-white text-xs font-bold"
                  style={{
                    background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                    zIndex: SOCIAL_PROOF_INITIALS.length - i,
                  }}
                >
                  {init}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-semibold">2,400+</span>{" "}
              founders joined this week
            </p>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="relative z-10 py-8 border-y border-white/[0.07] bg-card/50">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {STATS.map(({ label, value }, i) => (
            <div
              key={label}
              className="text-center"
              style={{
                opacity: heroVisible ? 1 : 0,
                transition: `opacity 0.5s ease ${0.6 + i * 0.1}s`,
              }}
            >
              <p
                className="font-display text-3xl font-extrabold"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {value}
              </p>
              <p className="text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wider">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section
        id="features"
        ref={featuresRef}
        className="relative z-10 px-6 py-20"
      >
        <div className="max-w-5xl mx-auto">
          <div
            className="text-center mb-12"
            style={{
              opacity: featuresVisible ? 1 : 0,
              transform: featuresVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-3">
              Everything you need to{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                grow fast
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Built for the next generation of Indian founders — where every
              connection has value.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map(
              ({ icon: Icon, label, desc, color, iconColor }, i) => (
                <div
                  key={label}
                  data-ocid={`landing.feature.item.${i + 1}`}
                  className="glass-card rounded-2xl p-6 transition-smooth hover:bg-white/[0.08] hover:border-white/20 group cursor-default"
                  style={{
                    opacity: featuresVisible ? 1 : 0,
                    transform: featuresVisible
                      ? "translateY(0)"
                      : "translateY(24px)",
                    transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`,
                  }}
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}
                  >
                    <Icon className="w-5 h-5" style={{ color: iconColor }} />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2 text-base">
                    {label}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── All 10 Modules Preview ── */}
      <section
        id="modules"
        className="relative z-10 px-6 py-16 border-t border-white/[0.06] bg-card/30"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold mb-3">
              10{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Advanced Modules
              </span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              From fundraising to hiring — your entire startup journey in one
              ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {MODULES.map(({ icon: Icon, label }, idx) => (
              <div
                key={label}
                data-ocid={`landing.module.item.${idx + 1}`}
                className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 text-center hover:bg-white/[0.08] transition-smooth group cursor-default"
                style={{
                  borderColor: "rgba(0,201,167,0.12)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center group-hover:scale-110 transition-smooth"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,201,167,0.2), rgba(0,153,255,0.2))",
                  }}
                >
                  <Icon className="w-4.5 h-4.5" style={{ color: "#00C9A7" }} />
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing Teaser ── */}
      <section
        id="pricing-teaser"
        className="relative z-10 px-6 py-16 border-t border-white/[0.06]"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold mb-2">
              Simple,{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Transparent Pricing
              </span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto text-sm">
              From exploring to leading — unlock every layer of India&apos;s #1
              Business Dating-Data-Deal Platform.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {PRICING_TEASER.map(
              ({ name, price, color, border, icon: PIcon, perks, popular }) => (
                <div
                  key={name}
                  className="relative glass-card rounded-2xl p-5 flex flex-col transition-smooth hover:scale-[1.025]"
                  style={{
                    border: `1.5px solid ${border}`,
                    boxShadow: popular
                      ? "0 0 32px rgba(0,201,167,0.2)"
                      : undefined,
                  }}
                >
                  {popular && (
                    <div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-extrabold px-3 py-1 rounded-full text-black"
                      style={{
                        background: "linear-gradient(90deg, #00C9A7, #0099FF)",
                      }}
                    >
                      Most Popular
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-3 mt-1">
                    <PIcon className="w-4 h-4 shrink-0" style={{ color }} />
                    <span
                      className="font-display font-bold text-sm"
                      style={{ color }}
                    >
                      {name}
                    </span>
                  </div>
                  <div className="flex items-end gap-1 mb-3">
                    <span className="font-display text-2xl font-extrabold text-foreground leading-none">
                      {price}
                    </span>
                    <span className="text-xs text-muted-foreground mb-0.5">
                      /mo
                    </span>
                  </div>
                  <ul className="space-y-1 flex-1">
                    {perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-center gap-1.5 text-[11px] text-muted-foreground"
                      >
                        <Check className="w-3 h-3 shrink-0" style={{ color }} />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
          </div>

          <div className="text-center">
            <Link to="/pricing">
              <Button
                data-ocid="landing.pricing.view_all_button"
                size="sm"
                className="font-semibold border-0 text-white hover:opacity-90 transition-smooth"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                  boxShadow: "0 4px 16px rgba(0,201,167,0.3)",
                }}
              >
                View All Plans &amp; Compare
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section
        className="relative z-10 px-6 py-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,201,167,0.08), rgba(0,153,255,0.06))",
        }}
      >
        {/* CTA glow blob — teal */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,201,167,0.12), transparent)",
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs font-semibold mb-6"
            style={{
              border: "1px solid rgba(0,201,167,0.25)",
              color: "#00C9A7",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
            Beta Access Open Now
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4">
            Ready to{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              build
            </span>{" "}
            with INQXN?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto">
            Join thousands of founders already connecting, collaborating, and
            capitalizing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              data-ocid="landing.demo.cta_button"
              onClick={handleDemoLogin}
              className="text-white border-0 hover:opacity-90 transition-smooth font-bold px-10 h-12 hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                boxShadow: "0 8px 30px rgba(0,201,167,0.35)",
              }}
            >
              <Zap className="w-4 h-4 mr-2" />
              Enter Demo
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-ocid="landing.learn_more.button"
              onClick={() =>
                document
                  .getElementById("features")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="border-white/10 hover:bg-white/[0.06] hover:border-white/20 font-semibold h-12 bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 px-6 py-6 border-t border-white/[0.07] glass-card">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/assets/images/inqxn-logo.png"
              alt="INQXN"
              className="h-7 w-auto object-contain"
              style={{ filter: "drop-shadow(0 0 6px rgba(0,201,167,0.3))" }}
            />
            <Badge variant="primary">Beta</Badge>
            <span className="text-xs text-muted-foreground/50 hidden sm:block">
              India&apos;s Quick &amp; Xtreme Networks
            </span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            © {isMounted ? new Date().getFullYear() : 2026} INQXN. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                isMounted ? window.location.hostname : "",
              )}`}
              className="hover:underline transition-smooth"
              style={{ color: "#00C9A7" }}
              target="_blank"
              rel="noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
