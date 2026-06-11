"use client";
import { useEffect, useState } from "react";

type User = {
  id: string;
  email: string;
  phoneNumber: string | null;
  address: string | null;
  role: "USER" | "ADMIN";
  createdAt: string;
  _count: { orders: number };
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    fetch("/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setUsers)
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
    <div className="p-8 text-white min-h-screen bg-black">
      <div className="mb-6">
        <h1 className="text-lg font-black uppercase tracking-[0.15em]">
          Users
        </h1>
        <p className="text-[11px] text-zinc-500 mt-1 tracking-widest">
          {users.length} members
        </p>
      </div>

      <div className="border border-white/[0.06] rounded-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.06]">
              <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                Email
              </th>
              <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                Phone
              </th>
              <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                Address
              </th>
              <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                Orders
              </th>
              <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                Role
              </th>
              <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                Joined
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-4 py-3 text-xs max-w-[180px] truncate">
                  {user.email}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-400">
                  {user.phoneNumber || "—"}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-400 max-w-[160px] truncate">
                  {user.address || "—"}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-400">
                  {user._count.orders}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider border ${
                      user.role === "ADMIN"
                        ? "border-white/30 bg-white/10 text-white"
                        : "border-zinc-700 bg-transparent text-zinc-500"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-600">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
