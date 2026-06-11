"use client";

import { useUser } from "@/app/user-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Header } from "../components/Header";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border border-white/20 border-t-white/80 rounded-full animate-spin" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">
            Loading
          </span>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>{children}</main>
    </div>
  );
}
