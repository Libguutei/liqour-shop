"use client";
import Link from "next/link";
import { useUser } from "@/app/user-provider";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/app/(client)/store/cart-store";
import { useState } from "react";
import { CartDrawer } from "./CartDrawer";
import { ProfileDropdown } from "./ProfileDropdown";

export function Header() {
  const { user, loading } = useUser();
  const router = useRouter();
  const { items } = useCartStore();
  const [cartOpen, setCartOpen] = useState(false);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-black/40 backdrop-blur-md border-b border-white/[0.06] font-sans antialiased">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 sm:px-12 lg:px-[88px]">
          <Logo />
          <div className="flex items-center gap-8">
            <LocationPill />
            <div className="flex items-center gap-6 text-zinc-400">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest hover:text-white transition-colors duration-300"
              >
                <CartIcon className="size-4" />
                <span className="text-white font-medium text-[10px] bg-white/10 px-1.5 py-0.5 rounded-sm">
                  {totalItems}
                </span>
              </button>
              {loading ? (
                <div className="size-4 rounded-full border border-zinc-700 animate-pulse" />
              ) : user ? (
                <ProfileDropdown />
              ) : (
                <button
                  type="button"
                  onClick={() => router.push("/login")}
                  className="hover:text-white transition-colors duration-300"
                >
                  <UserIcon className="size-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <img
        src="/hero/logo.svg"
        alt=""
        aria-hidden="true"
        className="h-6 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
      />
      <div className="flex flex-col justify-center border-l border-white/20 pl-3 h-7">
        <span className="font-extrabold text-[16px] tracking-[0.15em] uppercase text-white leading-none">
          THE <span className="text-zinc-400 font-light">LIQUOR</span>
        </span>
        <span className="text-[8px] font-medium uppercase tracking-[0.3em] text-zinc-500 mt-1 leading-none">
          EST. 2026
        </span>
      </div>
    </Link>
  );
}

function LocationPill() {
  return (
    <button
      type="button"
      className="hidden items-center gap-2 text-[11px] font-medium tracking-wider text-zinc-400 hover:text-white transition-colors duration-300 sm:flex"
    >
      <PinIcon className="size-3.5 text-zinc-500" />
      <span className="text-zinc-600 font-bold uppercase tracking-widest text-[9px]">
        Deliver to:
      </span>
      <span>Add Location</span>
      <ChevronDownIcon className="size-3.5 text-zinc-600" />
    </button>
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

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 18s6-5.5 6-10a6 6 0 1 0-12 0c0 4.5 6 10 6 10Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="m6 8 4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1.33 1.33h1.78l1.65 8.04a1.33 1.33 0 0 0 1.31 1.07h6.21a1.33 1.33 0 0 0 1.3-1.02l1.08-4.48H4.05"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
