import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth/options";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      items, // Expecting { productId, quantity, price }[]
      totalAmount,
    } = body;

    const secret = process.env.RAZORPAY_KEY_SECRET as string;

    const generated_signature = crypto
      .createHmac("sha256", secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const userId = (session.user as any).id;

    // Save orders in DB
    const orders = await Promise.all(
      items.map(async (item: any) => {
        return prisma.order.create({
          data: {
            userId: userId,
            productId: item.productId,
            quantity: item.quantity,
            totalAmount: item.price * item.quantity,
            razorpayId: razorpay_payment_id,
            status: "paid",
          },
        });
      })
    );

    return NextResponse.json(
      { message: "Payment verified successfully", orders },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Payment verification failed", error);
    return NextResponse.json(
      { error: "Payment verification failed" },
      { status: 500 }
    );
  }
}