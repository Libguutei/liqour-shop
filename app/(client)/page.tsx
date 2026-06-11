import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/app/components/ProductCard";
import { Footer } from "@/app/components/Footer";
import { CategoryFilter } from "../components/CategoryFilter";

export default async function Home() {
  const foods = await prisma.food.findMany({ include: { category: true } });
  const categories = await prisma.foodCategory.findMany();

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/30 via-black to-black" />
        <div className="relative z-20 text-center px-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500 mb-4">
            Premium Selection
          </p>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-[0.1em] text-white leading-none mb-6">
            The
            <br />
            <span className="text-zinc-400 font-light">Liquor</span>
          </h1>
          <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-600 mb-10">
            Aged to perfection · Est. 2026
          </p>
          <a
            href="#products"
            className="inline-flex items-center gap-2 border border-white/20 text-[10px] font-black uppercase tracking-[0.2em] px-6 py-3 rounded-sm hover:bg-white hover:text-black transition-colors duration-300"
          >
            Explore Collection
          </a>
        </div>
      </section>

      <section
        id="products"
        className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-[88px] py-16"
      >
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-600 mb-1">
              Our Selection
            </p>
            <h2 className="text-lg font-black uppercase tracking-[0.15em]">
              Collection
            </h2>
          </div>
          <p className="text-[11px] text-zinc-600 tracking-widest">
            {foods.length} products
          </p>
        </div>

        <CategoryFilter categories={categories} foods={foods} />
      </section>

      <Footer />
    </div>
  );
}
