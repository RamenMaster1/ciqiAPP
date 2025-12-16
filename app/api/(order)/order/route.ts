import { prismaDB } from "@/db/db.config";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    // 1. 接收符合 Schema 的字段
    const { userId, name, phone, province, city, district, address, zipCode } =
      await req.json();

    // 2. 校验必填字段 (根据你的 Schema，这些都是必填的)
    const missingFields = [];
    if (!userId) missingFields.push("userId");
    if (!name) missingFields.push("name");
    if (!phone) missingFields.push("phone");
    if (!province) missingFields.push("province");
    if (!city) missingFields.push("city");
    if (!address) missingFields.push("address");
    // zipCode 和 district 在某些设计里可选，但你的 Schema zipCode 也是 String 必填
    if (!zipCode) missingFields.push("zipCode");

    if (missingFields.length > 0) {
      return NextResponse.json(
        { message: `Missing required fields: ${missingFields.join(", ")}` },
        { status: 400 }
      );
    }

    // 3. 查找购物车
    const cart = await prismaDB.cart.findUnique({
      where: { userId: userId },
      include: {
        items: true,
      },
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 404 });
    }

    // 4. 创建收货地址 (使用正确的字段名)
    const userAddress = await prismaDB.orderAddress.create({
      data: {
        userId,
        name,      // 对应 Schema 的 name
        phone,     // 对应 Schema 的 phone
        province,  // 对应 Schema 的 province
        city,
        district: district || "", // 可选
        address,
        zipCode,   // 对应 Schema 的 zipCode
        isDefault: true 
      },
    });

    // 5. 遍历购物车创建订单
    for (const item of cart.items) {
      const productExists = await prismaDB.product.findUnique({
        where: { id: item.productId },
      });
      
      if (!productExists) continue;

      // 生成随机订单号
      const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

      await prismaDB.order.create({
        data: {
          quantity: item.quantity,
          usersId: userId,
          productId: item.productId,
          addressId: userAddress.id,
          totalAmount: productExists.price * item.quantity,
          orderNumber: orderNumber,
          status: "PENDING",
        },
      });
    }

    // 6. 清空购物车
    await prismaDB.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    return NextResponse.json(
      { message: "Order placed successfully!" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
};
