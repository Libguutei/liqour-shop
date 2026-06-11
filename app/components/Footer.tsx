"use client";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/[0.06] font-sans antialiased">
      <div className="bg-zinc-900 border-b border-white/[0.06]">
        <div className="mx-auto max-w-[1440px] flex items-center justify-center py-5 text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400 px-6 sm:px-12 lg:px-[88px]">
          <span>Premium Selection • Aged to Perfection</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-[80px] pb-8 sm:px-12 lg:px-[88px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-[160px]">
          <Logo />

          <div className="grid flex-1 grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-4 lg:gap-x-[56px]">
            <LinksColumn
              title="THE BRAND"
              links={["Our Story", "Distilleries", "Journal", "Contact"]}
            />
            <LinksColumn
              title="COLLECTIONS"
              links={[
                "All Whiskies",
                "Single Malt",
                "Rare Casks",
                "Limited Drops",
              ]}
            />
            <LinksColumn
              title="SERVICES"
              links={[
                "Delivery Info",
                "Private Tasting",
                "Secure Storage",
                "Gifting",
              ]}
            />
            <FollowUs />
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.06] text-center lg:text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600 leading-relaxed max-w-4xl">
            Government Warning: This website sells premium alcoholic beverages.
            You must be 21 years of age or older to enter and purchase. Please
            enjoy responsibly.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 py-4 text-[11px] font-medium tracking-wider text-zinc-500 uppercase sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-12">
          <p>
            &copy; {new Date().getFullYear()} The Liquor Store. All rights
            reserved.
          </p>
          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            Privacy policy
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            Terms of service
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            Cookie policy
          </a>
        </div>
      </div>
    </footer>
  );
}

function Logo() {
  return (
    <div className="flex flex-col items-start gap-3">
      <img
        src="/hero/logo.svg"
        alt=""
        aria-hidden="true"
        className="h-6 w-auto opacity-80"
      />
      <div className="flex flex-col leading-none">
        <span className="font-extrabold text-[16px] tracking-[0.15em] uppercase text-white">
          THE <span className="text-zinc-400 font-light">LIQUOR</span>
        </span>
        <span className="text-[8px] font-medium uppercase tracking-[0.3em] text-zinc-500 mt-1.5">
          EST. 2026
        </span>
      </div>
    </div>
  );
}

function LinksColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500">
        {title || " "}
      </p>
      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <a
            key={link}
            href="#"
            className="text-[12px] font-medium text-zinc-400 tracking-wide transition hover:text-white duration-300"
          >
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

function FollowUs() {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500">
        FOLLOW US
      </p>
      <div className="flex items-center gap-5 text-zinc-400">
        <a
          href="#"
          aria-label="Facebook"
          className="hover:text-white transition-colors duration-300"
        >
          <svg
            viewBox="0 0 28 28"
            fill="currentColor"
            className="size-5"
            aria-hidden="true"
          >
            <path d="M14 1.5C7.1 1.5 1.5 7.1 1.5 14c0 6.24 4.57 11.41 10.55 12.35V17.62H8.87V14h3.18v-2.76c0-3.14 1.87-4.88 4.73-4.88 1.37 0 2.8.25 2.8.25v3.08h-1.58c-1.55 0-2.04.97-2.04 1.96V14h3.47l-.56 3.62h-2.92v8.73C21.93 25.41 26.5 20.24 26.5 14c0-6.9-5.6-12.5-12.5-12.5Z" />
          </svg>
        </a>
        <a
          href="#"
          aria-label="Instagram"
          className="hover:text-white transition-colors duration-300"
        >
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="size-5"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="3"
              width="22"
              height="22"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle
              cx="14"
              cy="14"
              r="4.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="19.5" cy="8.5" r="1" fill="currentColor" />
          </svg>
        </a>
      </div>
    </div>
  );
}
