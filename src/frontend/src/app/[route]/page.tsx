"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useDemoAuth } from "../../contexts/DemoAuthContext";

// Dynamic imports to optimize bundle sizes
const Dashboard = dynamic(() => import("../../views/Dashboard"), { ssr: false });
const Profile = dynamic(() => import("../../views/Profile"), { ssr: false });
const Dating = dynamic(() => import("../../views/Dating"), { ssr: false });
const Explore = dynamic(() => import("../../views/Explore"), { ssr: false });
const Messages = dynamic(() => import("../../views/Messages"), { ssr: false });
const Jobs = dynamic(() => import("../../views/Jobs"), { ssr: false });
const KnowHow = dynamic(() => import("../../views/KnowHow"), { ssr: false });
const Advisory = dynamic(() => import("../../views/Advisory"), { ssr: false });
const Events = dynamic(() => import("../../views/Events"), { ssr: false });
const Marketplace = dynamic(() => import("../../views/Marketplace"), { ssr: false });
const Exchange = dynamic(() => import("../../views/Exchange"), { ssr: false });
const CollabHub = dynamic(() => import("../../views/CollabHub"), { ssr: false });
const Insights = dynamic(() => import("../../views/Insights"), { ssr: false });
const Fundraisers = dynamic(() => import("../../views/Fundraisers"), { ssr: false });
const Boardroom = dynamic(() => import("../../views/Boardroom"), { ssr: false });
const Promotions = dynamic(() => import("../../views/Promotions"), { ssr: false });
const Pricing = dynamic(() => import("../../views/Pricing"), { ssr: false });
const Wallet = dynamic(() => import("../../views/Wallet"), { ssr: false });
const Leaderboard = dynamic(() => import("../../views/Leaderboard"), { ssr: false });
const BusinessPages = dynamic(() => import("../../views/BusinessPages"), { ssr: false });
const StartupTools = dynamic(() => import("../../views/StartupTools"), { ssr: false });
const Economy = dynamic(() => import("../../views/Economy"), { ssr: false });
const News = dynamic(() => import("../../views/News"), { ssr: false });
const Data = dynamic(() => import("../../views/Data"), { ssr: false });
const Deals = dynamic(() => import("../../views/Deals"), { ssr: false });
const Qmail = dynamic(() => import("../../views/Qmail"), { ssr: false });
const Workstation = dynamic(() => import("../../views/Workstation"), { ssr: false });

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

interface PageProps {
  params: Promise<{ route: string }>;
}

export default function DynamicRoutePage({ params }: PageProps) {
  const { route } = use(params);
  const { isDemoMode } = useDemoAuth();
  const router = useRouter();

  // Authentication Guard Check
  const needsAuth = route !== "pricing";

  useEffect(() => {
    if (needsAuth && !isDemoMode) {
      router.push("/");
    }
  }, [needsAuth, isDemoMode, router]);

  if (needsAuth && !isDemoMode) {
    return <PageLoader />;
  }

  // Route Mapping
  switch (route) {
    case "dashboard":
      return <Dashboard />;
    case "profile":
      return <Profile />;
    case "dating":
      return <Dating />;
    case "explore":
      return <Explore />;
    case "messages":
      return <Messages />;
    case "jobs":
      return <Jobs />;
    case "know-how":
      return <KnowHow />;
    case "advisory":
      return <Advisory />;
    case "events":
      return <Events />;
    case "marketplace":
      return <Marketplace />;
    case "exchange":
      return <Exchange />;
    case "collab-hub":
      return <CollabHub />;
    case "insights":
      return <Insights />;
    case "fundraisers":
      return <Fundraisers />;
    case "boardroom":
      return <Boardroom />;
    case "promotions":
      return <Promotions />;
    case "pricing":
      return <Pricing />;
    case "wallet":
      return <Wallet />;
    case "leaderboard":
      return <Leaderboard />;
    case "business-pages":
      return <BusinessPages />;
    case "startup-tools":
      return <StartupTools />;
    case "economy":
      return <Economy />;
    case "news":
      return <News />;
    case "data":
      return <Data />;
    case "deals":
      return <Deals />;
    case "qmail":
      return <Qmail />;
    case "workstation":
      return <Workstation />;
    default:
      // Fallback redirect or 404
      return (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[50vh] gap-4">
          <h2 className="text-xl font-bold">404 - Page Not Found</h2>
          <button
            type="button"
            onClick={() => router.push(isDemoMode ? "/dashboard" : "/")}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg"
          >
            Go Back Home
          </button>
        </div>
      );
  }
}
