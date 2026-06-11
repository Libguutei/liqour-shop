"use client";
import { useEffect, useState } from "react";
import { ProductModal } from "./ProductModal";
import { ProductGrid } from "./ProductGrid";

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

const emptyForm = {
  foodName: "",
  price: "",
  image: "",
  ingredients: "",
  categoryId: "",
};

export default function ProductsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [foods, setFoods] = useState<Food[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editFood, setEditFood] = useState<Food | null>(null);
  const [form, setForm] = useState(emptyForm);

  const fetchFoods = () =>
    fetch("/api/items/foods")
      .then((r) => r.json())
      .then(setFoods);

  useEffect(() => {
    fetch("/api/items/categories")
      .then((r) => r.json())
      .then(setCategories);
    fetchFoods();
  }, []);

  const filtered =
    selectedCategory === "all"
      ? foods
      : foods.filter((f) => f.category.id === selectedCategory);

  const handleAdd = async () => {
    await fetch("/api/items/foods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        foodName: form.foodName,
        price: Number(form.price),
        image: form.image || null,
        ingredients: form.ingredients || null,
        category: { connect: { id: form.categoryId } },
      }),
    });
    if (!form.categoryId) {
      alert("Please select a category");
      return;
    }
    await fetchFoods();
    setIsAddOpen(false);
    setForm(emptyForm);
  };

  const handleEdit = async () => {
    if (!editFood) return;
    await fetch(`/api/items/foods/${editFood.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        foodName: editFood.foodName,
        price: Number(editFood.price),
        image: editFood.image || null,
        ingredients: editFood.ingredients || null,
        category: { connect: { id: editFood.categoryId } },
      }),
    });
    await fetchFoods();
    setEditFood(null);
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/items/foods", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setFoods((prev) => prev.filter((f) => f.id !== id));
    setEditFood(null);
  };

  return (
    <div className="p-8 text-white min-h-screen bg-black">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-black uppercase tracking-[0.15em]">
            Products
          </h1>
          <p className="text-[11px] text-zinc-500 mt-1 tracking-widest">
            {foods.length} items
          </p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="bg-white text-black text-[10px] font-black uppercase tracking-[0.18em] px-4 py-2.5 rounded-sm hover:bg-zinc-200 transition-colors"
        >
          + Add Product
        </button>
      </div>

      <div className="flex gap-2 flex-wrap mb-8">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-colors ${selectedCategory === "all" ? "bg-white text-black border-white" : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"}`}
        >
          All ({foods.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-colors ${selectedCategory === cat.id ? "bg-white text-black border-white" : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"}`}
          >
            {cat.categoryName} (
            {foods.filter((f) => f.category.id === cat.id).length})
          </button>
        ))}
      </div>

      <ProductGrid
        foods={filtered}
        onAdd={() => setIsAddOpen(true)}
        onEdit={(food) => setEditFood({ ...food })}
      />

      {isAddOpen && (
        <ProductModal
          title="Add Product"
          data={form}
          setData={setForm}
          categories={categories}
          onClose={() => setIsAddOpen(false)}
          onSave={handleAdd}
          onCategoryAdd={(cat) => setCategories((prev) => [...prev, cat])}
        />
      )}
      {editFood && (
        <ProductModal
          title="Edit Product"
          data={editFood}
          setData={setEditFood}
          categories={categories}
          onClose={() => setEditFood(null)}
          onSave={handleEdit}
          onDelete={() => handleDelete(editFood.id)}
          onCategoryAdd={(cat) => setCategories((prev) => [...prev, cat])}
        />
      )}
    </div>
  );
}
