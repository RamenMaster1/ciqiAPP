import { NextRequest, NextResponse } from "next/server";
import { prismaDB } from "@/db/db.config";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("🛒收到加入购物车请求:", body); // Log 1

    const { userId, productId, quantity = 1 } = body;

    if (!userId || !productId) {
      console.error("❌ 缺少必要参数:", { userId, productId });
      return NextResponse.json(
        { success: false, message: "Missing userId or productId" },
        { status: 400 }
      );
    }

    // 1. 查找或创建购物车
    console.log("🔍 正在查找用户购物车:", userId);
    let cart = await prismaDB.cart.findUnique({
      where: { userId: userId },
    });

    if (!cart) {
      console.log("🆕 用户没有购物车，正在创建...");
      cart = await prismaDB.cart.create({
        data: { userId: userId },
      });
      console.log("✅ 购物车创建成功:", cart.id);
    } else {
      console.log("✅ 找到现有购物车:", cart.id);
    }

    // 2. 查找购物车明细 (CartItem)
    // 注意：这里必须用 findFirst，因为 cartId + productId 组合查询
    console.log("🔍 检查商品是否已在购物车中...");
    const existingCartItem = await prismaDB.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId: productId,
      },
    });

    if (existingCartItem) {
      console.log("🔄 商品已存在，正在更新数量...");
      await prismaDB.cartItem.update({
        where: { id: existingCartItem.id },
        data: { quantity: existingCartItem.quantity + quantity },
      });
    } else {
      console.log("➕ 商品不在购物车，正在添加新记录...");
      await prismaDB.cartItem.create({
        data: {
          cartId: cart.id,
          productId: productId,
          quantity: quantity,
        },
      });
    }

    console.log("🎉 加入购物车成功！");
    return NextResponse.json(
      { success: true, message: "Successfully added to cart" },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("💥 严重错误 (Add to Cart Error):", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}