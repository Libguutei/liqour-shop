"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/app/user-provider";
import {
  User,
  ShoppingBag,
  LayoutDashboard,
  LogOut,
  ChevronDown,
} from "lucide-react";

export function ProfileDropdown() {
  const { user, logout } = useUser();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-300"
      >
        <UserIcon className="size-4" />
        <ChevronDown
          size={12}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-8 w-52 bg-zinc-950 border border-white/[0.08] rounded-sm shadow-2xl z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <p className="text-[10px] uppercase tracking-widest text-zinc-500">
              Signed in as
            </p>
            <p className="text-xs font-medium text-white mt-0.5 truncate">
              {user?.email}
            </p>
          </div>

          <div className="py-1">
            {user?.role === "ADMIN" && (
              <button
                onClick={() => {
                  router.push("/admin/products");
                  setOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-[11px] uppercase tracking-widest text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                <LayoutDashboard size={13} />
                Admin panel
              </button>
            )}
            <button
              onClick={() => {
                router.push("/orders");
                setOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-[11px] uppercase tracking-widest text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
            >
              <ShoppingBag size={13} />
              My orders
            </button>
          </div>

          <div className="border-t border-white/[0.06] py-1">
            <button
              onClick={() => {
                logout();
                setOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-[11px] uppercase tracking-widest text-red-400 hover:text-red-300 hover:bg-white/[0.04] transition-colors"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M13.33 14v-1.33A2.67 2.67 0 0 0 10.67 10H5.33a2.67 2.67 0 0 0-2.66 2.67V14"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="8"
        cy="4.67"
        r="2.67"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
