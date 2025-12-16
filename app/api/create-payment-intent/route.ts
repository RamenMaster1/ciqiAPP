import { NextRequest, NextResponse } from "next/server";
import { prismaDB } from "@/db/db.config";
import Stripe from "stripe";

// 初始化 Stripe (确保你的环境变量里有 STRIPE_SECRET_KEY)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
});

export const POST = async (req: NextRequest) => {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ message: "UserId is required" }, { status: 400 });
    }

    // 1. 去数据库查购物车，自己计算总价 (安全核心)
    const cart = await prismaDB.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }

    // 计算总金额 (Stripe 使用最小单位，人民币是“分”)
    const totalAmount = cart.items.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);

    // 2. 向 Stripe 申请支付意向
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // ⚠️ 必须乘以 100
      currency: "cny", // 货币代码
      automatic_payment_methods: { enabled: true },
    });

    // 3. 返回 clientSecret 给前端
    return NextResponse.json({ 
      clientSecret: paymentIntent.client_secret 
    });

  } catch (error: any) {
    console.error("Stripe Error:", error);
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
};