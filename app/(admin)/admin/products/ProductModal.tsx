"use client";
import { useState } from "react";
import { UploadImage } from "@/app/components/UploadImage";
import { X, Plus } from "lucide-react";

type Category = { id: string; categoryName: string };

interface Props {
  title: string;
  data: any;
  setData: (val: any) => void;
  categories: Category[];
  onClose: () => void;
  onSave: () => void;
  onDelete?: () => void;
  onCategoryAdd: (cat: Category) => void;
}

export function ProductModal({
  title,
  data,
  setData,
  categories,
  onClose,
  onSave,
  onDelete,
  onCategoryAdd,
}: Props) {
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  const handleAddCategory = async () => {
    if (!newCategory) return;
    const res = await fetch("/api/items/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryName: newCategory }),
    });
    const created = await res.json();
    onCategoryAdd(created);
    setData((p: any) => ({ ...p, categoryId: created.id }));
    setNewCategory("");
    setIsAddingCategory(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-zinc-950 border border-white/[0.06] rounded-sm p-6 w-full max-w-sm">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-sm font-black uppercase tracking-[0.15em]">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">
              Name
            </label>
            <input
              value={data.foodName}
              onChange={(e) =>
                setData((p: any) => ({ ...p, foodName: e.target.value }))
              }
              className="w-full bg-zinc-900 border border-white/[0.08] px-3 py-2 text-sm text-white outline-none rounded-sm focus:border-white/30"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">
              Category
            </label>
            <div className="flex gap-2">
              <select
                value={data.categoryId}
                onChange={(e) =>
                  setData((p: any) => ({ ...p, categoryId: e.target.value }))
                }
                className="flex-1 bg-zinc-900 border border-white/[0.08] px-3 py-2 text-sm text-white outline-none rounded-sm focus:border-white/30"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.categoryName}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setIsAddingCategory(true)}
                className="border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 transition-colors px-3 rounded-sm"
              >
                <Plus size={14} />
              </button>
            </div>
            {isAddingCategory && (
              <div className="flex gap-2 mt-2">
                <input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Category name"
                  className="flex-1 bg-zinc-900 border border-white/[0.08] px-3 py-2 text-sm text-white outline-none rounded-sm focus:border-white/30"
                />
                <button
                  onClick={handleAddCategory}
                  className="bg-white text-black text-[10px] font-black uppercase tracking-wider px-3 rounded-sm hover:bg-zinc-200 transition-colors"
                >
                  Add
                </button>
                <button
                  onClick={() => setIsAddingCategory(false)}
                  className="border border-white/10 text-zinc-400 text-[10px] px-3 rounded-sm hover:border-white/30 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">
              Description
            </label>
            <textarea
              value={data.ingredients || ""}
              onChange={(e) =>
                setData((p: any) => ({ ...p, ingredients: e.target.value }))
              }
              rows={2}
              className="w-full bg-zinc-900 border border-white/[0.08] px-3 py-2 text-sm text-white outline-none rounded-sm focus:border-white/30 resize-none"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">
              Price
            </label>
            <input
              type="number"
              value={data.price}
              onChange={(e) =>
                setData((p: any) => ({ ...p, price: e.target.value }))
              }
              className="w-full bg-zinc-900 border border-white/[0.08] px-3 py-2 text-sm text-white outline-none rounded-sm focus:border-white/30"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">
              Image
            </label>
            <UploadImage
              value={data.image || null}
              onChange={(url) => setData((p: any) => ({ ...p, image: url }))}
            />
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          {onDelete && (
            <button
              onClick={onDelete}
              className="border border-red-500/30 text-red-400 text-[10px] font-bold uppercase tracking-widest px-3 py-2.5 rounded-sm hover:bg-red-500/10 transition-colors"
            >
              Delete
            </button>
          )}
          <button
            onClick={onSave}
            className="flex-1 bg-white text-black text-[10px] font-black uppercase tracking-[0.18em] py-2.5 rounded-sm hover:bg-zinc-200 transition-colors"
          >
            Save
          </button>
          <button
            onClick={onClose}
            className="flex-1 border border-white/10 text-zinc-400 text-[10px] font-bold uppercase tracking-widest py-2.5 rounded-sm hover:border-white/30 hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
