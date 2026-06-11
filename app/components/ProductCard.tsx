"use client";
import { useCartStore } from "@/app/(client)/store/cart-store";
import { ShoppingBag, Plus, Minus } from "lucide-react";
import Link from "next/link";

type Food = {
  id: string;
  foodName: string;
  price: number;
  image: string | null;
  ingredients: string | null;
};

export function ProductCard({ food }: { food: Food }) {
  const { items, addItem, updateQuantity } = useCartStore();
  const cartItem = items.find((i) => i.id === food.id);

  return (
    <Link
      href={`/products/${food.id}`}
      className="border border-white/[0.06] rounded-sm overflow-hidden group hover:border-white/20 transition-colors block"
    >
      <div className="relative">
        {food.image ? (
          <img
            src={food.image}
            alt={food.foodName}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-zinc-900 flex items-center justify-center text-zinc-700 text-xs uppercase tracking-widest">
            No image
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs font-bold uppercase tracking-wider truncate">
          {food.foodName}
        </p>
        {food.ingredients && (
          <p className="text-[10px] text-zinc-600 mt-1 line-clamp-2">
            {food.ingredients}
          </p>
        )}
        <div className="flex items-center justify-between mt-3">
          <span className="text-sm font-black">${food.price.toFixed(2)}</span>
          {cartItem ? (
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  updateQuantity(food.id, cartItem.quantity - 1);
                }}
                className="w-7 h-7 border border-white/10 rounded-sm flex items-center justify-center hover:border-white/30 transition-colors"
              >
                <Minus size={12} />
              </button>
              <span className="text-xs font-bold w-4 text-center">
                {cartItem.quantity}
              </span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  updateQuantity(food.id, cartItem.quantity + 1);
                }}
                className="w-7 h-7 border border-white/10 rounded-sm flex items-center justify-center hover:border-white/30 transition-colors"
              >
                <Plus size={12} />
              </button>
            </div>
          ) : (
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem({
                  id: food.id,
                  foodName: food.foodName,
                  price: food.price,
                  image: food.image,
                });
              }}
              className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider border border-white/10 px-3 py-1.5 rounded-sm hover:border-white/30 hover:text-white transition-colors text-zinc-400"
            >
              <ShoppingBag size={12} />
              Add
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
