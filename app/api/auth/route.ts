import { Resend } from "resend";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();

    if (!body.email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 },
      );
    }

    if (body.otp) {
      const user = await prisma.user.findUnique({
        where: { email: body.email },
      });

      if (!user || !user.otp) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 },
        );
      }

      try {
        const payload = jwt.verify(
          user.otp,
          process.env.JWT_SECRET || "SIGNING-BTI",
        ) as { otp: string };

        if (payload.otp !== body.otp) {
          return NextResponse.json({ message: "Invalid OTP" }, { status: 401 });
        }

        await prisma.user.update({
          where: { email: body.email },
          data: { otp: null },
        });

        const accessToken = jwt.sign(
          { email: body.email, role: user.role },
          process.env.JWT_SECRET || "SIGNING-BTI",
          { expiresIn: "7d" },
        );

        return NextResponse.json({ accessToken }, { status: 200 });
      } catch {
        return NextResponse.json({ message: "OTP expired" }, { status: 401 });
      }
    }

    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(body.email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address" },
        { status: 400 },
      );
    }

    const generateOtp = () =>
      (Math.floor(Math.random() * 9000) + 1000).toString();
    const resend = new Resend(process.env.RESEND_API_KEY);
    const otp = generateOtp();
    const token = jwt.sign({ otp }, process.env.JWT_SECRET || "SIGNING-BTI", {
      expiresIn: "5m",
    });

    const user = await prisma.user.findUnique({ where: { email: body.email } });

    if (!user) {
      await prisma.user.create({ data: { email: body.email, otp: token } });
    } else {
      await prisma.user.update({
        where: { email: body.email },
        data: { otp: token },
      });
    }

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: body.email,
      subject: "YOUR OTP CODE",
      html: `<p>Your code is <strong>${otp}</strong>. It will expire in 5 minutes.</p>`,
    });

    return NextResponse.json(
      { message: "OTP sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
};
