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

interface Props {
  foods: Food[];
  onAdd: () => void;
  onEdit: (food: Food) => void;
}

export function ProductGrid({ foods, onAdd, onEdit }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <button
        onClick={onAdd}
        className="border border-dashed border-white/10 rounded-sm flex flex-col items-center justify-center gap-2 py-10 hover:border-white/30 transition-colors text-zinc-600 hover:text-zinc-400"
      >
        <span className="text-2xl">+</span>
        <span className="text-[10px] uppercase tracking-widest">
          Add Product
        </span>
      </button>
      {foods.map((food) => (
        <div
          key={food.id}
          onClick={() => onEdit(food)}
          className="border border-white/[0.06] rounded-sm overflow-hidden cursor-pointer hover:border-white/20 transition-colors"
        >
          {food.image ? (
            <img
              src={food.image}
              alt={food.foodName}
              className="w-full h-40 object-cover"
            />
          ) : (
            <div className="w-full h-40 bg-zinc-900 flex items-center justify-center text-zinc-700 text-xs uppercase tracking-widest">
              No image
            </div>
          )}
          <div className="p-3">
            <p className="text-xs font-bold uppercase tracking-wider truncate">
              {food.foodName}
            </p>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              ${food.price.toFixed(2)}
            </p>
            {food.ingredients && (
              <p className="text-[10px] text-zinc-600 mt-1 line-clamp-2">
                {food.ingredients}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
