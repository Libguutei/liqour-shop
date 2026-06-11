"use client";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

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
  user: { email: string };
  foodOrderItems: OrderItem[];
};

const badgeStyle: Record<string, string> = {
  PENDING: "border-orange-500/30 bg-orange-500/10 text-orange-400",
  DELIVERED: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  CANCELED: "border-zinc-700 bg-transparent text-zinc-500",
};

const statusLabel: Record<string, string> = {
  PENDING: "Захиалга хүлээн авсан",
  DELIVERED: "Хүргэгдсэн",
  CANCELED: "Цуцлагдсан",
};

const statuses = ["PENDING", "DELIVERED", "CANCELED"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    fetch("/api/admin/orders", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleStatus = async (id: string, status: string) => {
    const token = localStorage.getItem("accessToken");
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id, status }),
    });
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: status as Order["status"] } : o,
      ),
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border border-white/20 border-t-white/80 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-8 text-white min-h-screen bg-black">
      <div className="mb-6">
        <h1 className="text-lg font-black uppercase tracking-[0.15em]">
          Orders
        </h1>
        <p className="text-[11px] text-zinc-500 mt-1 tracking-widest">
          {orders.length} orders
        </p>
      </div>

      <div className="border border-white/[0.06] rounded-sm overflow-hidden">
        {orders.length === 0 ? (
          <div className="text-center text-zinc-600 text-xs py-10 tracking-widest uppercase">
            No orders yet
          </div>
        ) : (
          <div className="divide-y divide-white/[0.04]">
            {orders.map((order) => (
              <div
                key={order.id}
                className="py-4 px-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">
                      {order.user.email}
                    </p>
                    <p className="text-[10px] text-zinc-600 mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-xs font-black">
                      ${order.totalPrice.toFixed(2)}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wider border whitespace-nowrap ${badgeStyle[order.status]}`}
                    >
                      {statusLabel[order.status]}
                    </span>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatus(order.id, e.target.value)}
                      className="text-[10px] uppercase tracking-wider border border-white/10 rounded-sm px-2 py-0.5 bg-zinc-900 text-zinc-400 outline-none cursor-pointer hover:border-white/30 transition-colors"
                    >
                      {statuses.map((s) => (
                        <option
                          key={s}
                          value={s}
                          className="bg-zinc-900 text-white"
                        >
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => toggle(order.id)}
                  className="flex items-center gap-1.5 text-[10px] text-zinc-500 hover:text-white transition-colors mt-2"
                >
                  {expanded.has(order.id) ? (
                    <ChevronUp size={12} />
                  ) : (
                    <ChevronDown size={12} />
                  )}
                  {order.foodOrderItems.length} item
                  {order.foodOrderItems.length > 1 ? "s" : ""}
                </button>

                {expanded.has(order.id) && (
                  <div className="mt-3 space-y-2 pl-4 border-l border-white/[0.06]">
                    {order.foodOrderItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        {item.food.image && (
                          <img
                            src={item.food.image}
                            className="w-8 h-8 object-cover rounded-sm flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-zinc-400 truncate">
                            🥃 {item.food.foodName}
                          </p>
                          <p className="text-[10px] text-zinc-600">
                            x{item.quantity} · $
                            {(item.food.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
