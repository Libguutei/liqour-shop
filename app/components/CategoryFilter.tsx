"use client";
import { useState } from "react";
import { ProductCard } from "./ProductCard";

type Category = { id: string; categoryName: string };
type Food = {
  id: string;
  foodName: string;
  price: number;
  image: string | null;
  ingredients: string | null;
  category: Category;
  categoryId: string;
};

export function CategoryFilter({
  categories,
  foods,
}: {
  categories: Category[];
  foods: Food[];
}) {
  const [selected, setSelected] = useState("all");

  const filtered =
    selected === "all"
      ? foods
      : foods.filter((f) => f.category.id === selected);

  return (
    <>
      <div className="flex gap-2 flex-wrap mb-8">
        <button
          onClick={() => setSelected("all")}
          className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-colors ${selected === "all" ? "bg-white text-black border-white" : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"}`}
        >
          All ({foods.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelected(cat.id)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-colors ${selected === cat.id ? "bg-white text-black border-white" : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"}`}
          >
            {cat.categoryName} (
            {foods.filter((f) => f.category.id === cat.id).length})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((food) => (
          <ProductCard key={food.id} food={food} />
        ))}
      </div>
    </>
  );
}
