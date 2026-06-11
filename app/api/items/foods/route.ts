import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
import { Prisma } from "@/app/generated/prisma";

export const dynamic = "force-dynamic";

export const GET = async () => {
  const result = await prisma.food.findMany({
    include: { category: true },
  });
  return NextResponse.json(result);
};

export const POST = async (request: NextRequest) => {
  const body: Prisma.FoodCreateInput = await request.json();
  const result = await prisma.food.create({ data: body });
  return NextResponse.json(result);
};

export const DELETE = async (request: NextRequest) => {
  const { id } = await request.json();
  await prisma.food.delete({ where: { id } });
  return NextResponse.json({ message: "Deleted" });
};
