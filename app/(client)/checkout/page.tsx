"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/app/(client)/store/cart-store";
import {
  ArrowLeft,
  ShoppingBag,
  CreditCard,
  Banknote,
  QrCode,
  Lock,
} from "lucide-react";

type PaymentMethod = "CASH" | "CARD" | "QPAY";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart } = useCartStore();
  const [form, setForm] = useState({ phoneNumber: "", address: "" });
  const [payment, setPayment] = useState<PaymentMethod>("CASH");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOrder = async () => {
    if (!form.phoneNumber || !form.address) {
      setError("Please fill in all fields");
      return;
    }
    if (payment !== "CASH") return;

    setIsLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("accessToken");
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id,
            quantity: i.quantity,
            price: i.price,
          })),
          phoneNumber: form.phoneNumber,
          address: form.address,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      clearCart();
      router.push("/orders");
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4">
        <ShoppingBag size={40} className="text-zinc-700" />
        <p className="text-[11px] uppercase tracking-widest text-zinc-600">
          Your cart is empty
        </p>
        <button
          onClick={() => router.push("/")}
          className="text-[10px] font-black uppercase tracking-[0.2em] border border-white/10 px-4 py-2 rounded-sm hover:border-white/30 transition-colors"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-500 hover:text-white text-[10px] uppercase tracking-widest transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back
        </button>

        <h1 className="text-lg font-black uppercase tracking-[0.15em] mb-8">
          Checkout
        </h1>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">
                Phone number
              </label>
              <input
                type="tel"
                value={form.phoneNumber}
                onChange={(e) =>
                  setForm((p) => ({ ...p, phoneNumber: e.target.value }))
                }
                placeholder="+976 9999 9999"
                className="w-full bg-zinc-900 border border-white/[0.08] px-4 py-3 text-sm text-white outline-none rounded-sm focus:border-white/30 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">
                Delivery address
              </label>
              <textarea
                value={form.address}
                onChange={(e) =>
                  setForm((p) => ({ ...p, address: e.target.value }))
                }
                placeholder="Дүүрэг, хороо, байр, тоот..."
                rows={3}
                className="w-full bg-zinc-900 border border-white/[0.08] px-4 py-3 text-sm text-white outline-none rounded-sm focus:border-white/30 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-2">
                Payment method
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: "CASH",
                      label: "Cash",
                      icon: Banknote,
                      available: true,
                    },
                    {
                      id: "CARD",
                      label: "Card",
                      icon: CreditCard,
                      available: false,
                    },
                    {
                      id: "QPAY",
                      label: "QPay",
                      icon: QrCode,
                      available: false,
                    },
                  ] as const
                ).map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPayment(method.id)}
                    className={`relative flex flex-col items-center gap-2 py-3 border rounded-sm transition-colors ${
                      payment === method.id
                        ? "border-white/40 bg-white/[0.06] text-white"
                        : "border-white/[0.08] text-zinc-500 hover:border-white/20"
                    } ${!method.available ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <method.icon size={16} />
                    <span className="text-[10px] uppercase tracking-widest">
                      {method.label}
                    </span>
                    {!method.available && (
                      <Lock
                        size={10}
                        className="absolute top-1.5 right-1.5 text-zinc-600"
                      />
                    )}
                  </button>
                ))}
              </div>
              {payment !== "CASH" && (
                <p className="text-[10px] text-zinc-600 mt-2 tracking-wide">
                  Sorry, this payment section is permanently locked.
                </p>
              )}
            </div>

            {error && (
              <p className="text-[11px] text-red-400 tracking-wide">{error}</p>
            )}
          </div>

          <div className="border border-white/[0.06] rounded-sm p-5 space-y-3 h-fit">
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-3">
              Order summary
            </p>
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-zinc-400 truncate max-w-[160px]">
                  {item.foodName}{" "}
                  <span className="text-zinc-600">x{item.quantity}</span>
                </span>
                <span className="font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500">
                Total
              </span>
              <span className="text-sm font-black">${total().toFixed(2)}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleOrder}
          disabled={isLoading || payment !== "CASH"}
          className="w-full mt-8 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] py-4 rounded-sm hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Placing order..." : "Place order"}
        </button>
      </div>
    </div>
  );
}
