"use client";
import { useCartStore } from "@/app/(client)/store/cart-store";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: Props) {
  const { items, removeItem, updateQuantity, total } = useCartStore();
  const router = useRouter();

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-40" onClick={onClose} />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-zinc-950 border-l border-white/[0.06] z-50 transition-transform duration-300 flex flex-col ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.15em]">
              Cart
            </h2>
            <p className="text-[10px] text-zinc-500 mt-0.5 tracking-widest">
              {items.length} items
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 gap-3 text-zinc-700">
              <ShoppingBag size={32} />
              <p className="text-[11px] uppercase tracking-widest">
                Cart is empty
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 border-b border-white/[0.04] pb-4"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    className="w-16 h-16 object-cover rounded-sm flex-shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 bg-zinc-900 rounded-sm flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wide truncate">
                    {item.foodName}
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    ${item.price.toFixed(2)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 border border-white/10 rounded-sm flex items-center justify-center hover:border-white/30 transition-colors"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="text-xs font-bold w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 border border-white/10 rounded-sm flex items-center justify-center hover:border-white/30 transition-colors"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-zinc-600 hover:text-red-400 transition-colors self-start"
                >
                  <X size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-white/[0.06]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500">
                Total
              </span>
              <span className="text-sm font-black">${total().toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                onClose();
                router.push("/checkout");
              }}
              className="w-full bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] py-4 rounded-sm hover:bg-zinc-200 transition-colors"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
