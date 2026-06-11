import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export const POST = async (request: NextRequest) => {
  try {
    const authorization = request.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const token = authorization.split(" ")[1];
    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET || "SIGNING-BTI",
    ) as { email: string };

    const user = await prisma.user.findUnique({
      where: { email: payload.email },
    });
    if (!user)
      return NextResponse.json({ message: "User not found" }, { status: 404 });

    const { items, phoneNumber, address } = await request.json();

    if (!phoneNumber || !address) {
      return NextResponse.json(
        { message: "Phone and address are required" },
        { status: 400 },
      );
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { phoneNumber, address },
    });

    const totalPrice = items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + item.price * item.quantity,
      0,
    );

    const order = await prisma.foodOrder.create({
      data: {
        userId: user.id,
        totalPrice,
        foodOrderItems: {
          create: items.map((item: { id: string; quantity: number }) => ({
            foodId: item.id,
            quantity: item.quantity,
          })),
        },
      },
    });

    return NextResponse.json(
      { message: "Order placed", orderId: order.id },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
};
