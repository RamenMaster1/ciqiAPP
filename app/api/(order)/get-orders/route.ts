import { prismaDB } from "@/db/db.config";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const { userId } = await req.json();
  try {
    if (!userId) {
      return NextResponse.json(
        { message: "User id is required" },
        { status: 400 }
      );
    }
    const orders = await prismaDB.order.findMany({
      where: {
        usersId: userId,
      },
      include: {
        // 🟢 修复：这里必须是小写 product，要和 schema.prisma 里的字段名一致
        product: {
          select: {
            name: true,
            price: true,
            mainImage: true,
          },
        },
        address: true,
      },
      orderBy: {
        createdAt: 'desc' // 建议按时间倒序排列
      }
    });
    return NextResponse.json({ orders, status: 200 });
  } catch (error) {
    console.error("Get orders error:", error);
    return NextResponse.json(
      { message: "Error fetching orders" },
      { status: 500 }
    );
  }
};