"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useDemoAuth } from "../../../contexts/DemoAuthContext";

const LiveRoom = dynamic(() => import("../../../views/LiveRoom"), { ssr: false });

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground">Loading Room...</p>
      </div>
    </div>
  );
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LiveRoomPage({ params }: PageProps) {
  // Unpack params using React's use() hook for Next.js 15 compatibility
  use(params);
  const { isDemoMode } = useDemoAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isDemoMode) {
      router.push("/");
    }
  }, [isDemoMode, router]);

  if (!isDemoMode) {
    return <PageLoader />;
  }

  return <LiveRoom />;
}
