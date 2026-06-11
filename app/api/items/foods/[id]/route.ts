import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;
  const result = await prisma.food.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!result)
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(result);
};

export const PATCH = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const { id } = await params;
    const body = await request.json();
    const result = await prisma.food.update({
      where: { id },
      data: {
        foodName: body.foodName,
        price: Number(body.price),
        image: body.image || null,
        ingredients: body.ingredients || null,
        category: { connect: { id: body.category.connect.id } },
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
};
