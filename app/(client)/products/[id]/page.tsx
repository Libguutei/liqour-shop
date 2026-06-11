import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/app/components/AddToCartButton";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const food = await prisma.food.findUnique({
    where: { id },
    include: { category: true },
  });

  if (!food) notFound();

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          href="/"
          className="flex items-center gap-2 text-zinc-500 hover:text-white text-[10px] uppercase tracking-widest transition-colors mb-8 w-fit"
        >
          <ArrowLeft size={14} />
          Back
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square rounded-sm overflow-hidden bg-zinc-900">
            {food.image ? (
              <img
                src={food.image}
                alt={food.foodName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-700 text-xs uppercase tracking-widest">
                No image
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-600 mb-2">
              {food.category.categoryName}
            </p>
            <h1 className="text-2xl font-black uppercase tracking-[0.1em] mb-4">
              {food.foodName}
            </h1>
            {food.ingredients && (
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                {food.ingredients}
              </p>
            )}
            <p className="text-3xl font-black mb-8">${food.price.toFixed(2)}</p>
            <AddToCartButton
              food={{
                id: food.id,
                foodName: food.foodName,
                price: food.price,
                image: food.image,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
