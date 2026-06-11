import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export const GET = async () => {
  const result = await prisma.foodCategory.findMany();
  return NextResponse.json(result);
};

export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();
    const result = await prisma.foodCategory.create({
      data: { categoryName: body.categoryName },
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
};
