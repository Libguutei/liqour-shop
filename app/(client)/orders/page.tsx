"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Package } from "lucide-react";

type OrderItem = {
  id: string;
  quantity: number;
  food: { foodName: string; price: number; image: string | null };
};

type Order = {
  id: string;
  totalPrice: number;
  status: "PENDING" | "DELIVERED" | "CANCELED";
  createdAt: string;
  foodOrderItems: OrderItem[];
};

const badgeStyle: Record<string, string> = {
  PENDING: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  DELIVERED: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  CANCELED: "border-zinc-700 bg-transparent text-zinc-500",
};

const statusLabel: Record<string, string> = {
  PENDING: "Захиалга амжилттай бүртгэгдлээ",
  DELIVERED: "Хүргэгдсэн",
  CANCELED: "Цуцлагдсан",
};

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    fetch("/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border border-white/20 border-t-white/80 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-zinc-500 hover:text-white text-[10px] uppercase tracking-widest transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back to shop
        </button>

        <h1 className="text-lg font-black uppercase tracking-[0.15em] mb-8">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-20 text-zinc-700">
            <Package size={40} />
            <p className="text-[11px] uppercase tracking-widest">
              No orders yet
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-white/[0.06] rounded-sm p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10px] text-zinc-600 uppercase tracking-widest">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-[9px] text-zinc-700 mt-0.5 font-mono">
                      {order.id.slice(0, 8)}...
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wider border ${badgeStyle[order.status]}`}
                  >
                    {statusLabel[order.status]}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {order.foodOrderItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      {item.food.image ? (
                        <img
                          src={item.food.image}
                          className="w-10 h-10 object-cover rounded-sm flex-shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-zinc-900 rounded-sm flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">
                          {item.food.foodName}
                        </p>
                        <p className="text-[10px] text-zinc-600">
                          x{item.quantity}
                        </p>
                      </div>
                      <p className="text-xs font-medium">
                        ${(item.food.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">
                    Total
                  </span>
                  <span className="text-sm font-black">
                    ${order.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
