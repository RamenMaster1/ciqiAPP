import { NextRequest, NextResponse } from "next/server";
import { prismaDB } from "@/db/db.config";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("🛒 Received request to add to cart:", body); // Log 1

    const { userId, productId, quantity = 1 } = body;

    if (!userId || !productId) {
      console.error("❌ Missing required parameters:", { userId, productId });
      return NextResponse.json(
        { success: false, message: "Missing userId or productId" },
        { status: 400 }
      );
    }

    // 1. Find or create a cart
    console.log("🔍 Searching for user cart:", userId);
    let cart = await prismaDB.cart.findUnique({
      where: { userId: userId },
    });

    if (!cart) {
      console.log("🆕 User doesn't have a cart, creating one...");
      cart = await prismaDB.cart.create({
        data: { userId: userId },
      });
      console.log("✅ Cart created successfully:", cart.id);
    } else {
      console.log("✅ Found existing cart:", cart.id);
    }

    // 2. Find cart item (CartItem)
    // Note: We must use findFirst because we query by the combination of cartId + productId
    console.log("🔍 Checking if product is already in the cart...");
    const existingCartItem = await prismaDB.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId: productId,
      },
    });

    if (existingCartItem) {
      console.log("🔄 Product already exists, updating quantity...");
      await prismaDB.cartItem.update({
        where: { id: existingCartItem.id },
        data: { quantity: existingCartItem.quantity + quantity },
      });
    } else {
      console.log("➕ Product is not in the cart, adding a new entry...");
      await prismaDB.cartItem.create({
        data: {
          cartId: cart.id,
          productId: productId,
          quantity: quantity,
        },
      });
    }

    console.log("🎉 Successfully added to cart!");
    return NextResponse.json(
      { success: true, message: "Successfully added to cart" },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("💥 Critical error (Add to Cart Error):", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
