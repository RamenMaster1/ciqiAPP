import { NextRequest, NextResponse } from "next/server";
import { prismaDB } from "@/db/db.config";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ message: "UserId required" }, { status: 400 });
    }

    // 查找购物车，并包含里面的商品详情
    const cart = await prismaDB.cart.findUnique({
      where: { userId: userId },
      include: {
        items: {
          include: {
            product: true, // 🟢 关键：把商品名字、图片都查出来
          },
        },
      },
    });

    if (!cart) {
      return NextResponse.json({ items: [] }, { status: 200 });
    }

    return NextResponse.json({ items: cart.items }, { status: 200 });
  } catch (error) {
    console.error("Get cart error:", error);
    return NextResponse.json({ message: "Internal Error" }, { status: 500 });
  }
}