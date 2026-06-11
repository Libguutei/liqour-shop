"use client";
import { useCartStore } from "@/app/(client)/store/cart-store";
import { ShoppingBag, Plus, Minus } from "lucide-react";

type Food = {
  id: string;
  foodName: string;
  price: number;
  image: string | null;
};

export function AddToCartButton({ food }: { food: Food }) {
  const { items, addItem, updateQuantity } = useCartStore();
  const cartItem = items.find((i) => i.id === food.id);

  if (cartItem) {
    return (
      <div className="flex items-center gap-4">
        <button
          onClick={() => updateQuantity(food.id, cartItem.quantity - 1)}
          className="w-10 h-10 border border-white/10 rounded-sm flex items-center justify-center hover:border-white/30 transition-colors"
        >
          <Minus size={14} />
        </button>
        <span className="text-lg font-black w-8 text-center">
          {cartItem.quantity}
        </span>
        <button
          onClick={() => updateQuantity(food.id, cartItem.quantity + 1)}
          className="w-10 h-10 border border-white/10 rounded-sm flex items-center justify-center hover:border-white/30 transition-colors"
        >
          <Plus size={14} />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => addItem(food)}
      className="flex items-center gap-3 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] px-6 py-4 rounded-sm hover:bg-zinc-200 transition-colors"
    >
      <ShoppingBag size={14} />
      Add to cart
    </button>
  );
}
