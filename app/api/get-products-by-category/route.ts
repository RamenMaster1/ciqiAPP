import { NextRequest, NextResponse } from "next/server";
import { prismaDB } from "@/db/db.config";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { category } = body;

    if (!category) {
      return NextResponse.json(
        { success: false, message: "请提供分类名称" },
        { status: 400 }
      );
    }

    console.log("查询分类:", category);

    // 🟢 修正 1：直接根据字符串字段 category 查询
    // 之前是: categories: { some: { name: category } } -> 错误
    const products = await prismaDB.product.findMany({
      where: {
        category: category, 
      },
      // 🟢 修正 2：删除 include，因为 Product 表里没有 user 和 categories 关联了
      orderBy: {
        createdAt: "desc",
      },
    });

    console.log(`找到 ${products.length} 个产品`);

    const formattedProducts = products.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      mainImage: product.mainImage,
      otherImages: product.otherImages,
      
      // 🟢 修正 3：category 直接取字段值，不再是数组
      category: product.category, 
      
      // 保持其他字段的健壮性
      quantity: (product as any).quantity || 0,
      porcelainType: (product as any).porcelainType || "其他",
      dynasty: (product as any).dynasty,
      craftsman: (product as any).craftsman,
      isFeatured: (product as any).isFeatured || false,
      isAntique: (product as any).isAntique || false,
      createdAt: product.createdAt,
    }));

    return NextResponse.json(
      {
        success: true,
        message: `获取 ${category} 分类产品成功`,
        data: formattedProducts,
        total: formattedProducts.length,
        category: category,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("按分类获取产品错误:", error);
    return NextResponse.json(
      {
        success: false,
        message: "获取产品失败",
        error: error.message,
      },
      { status: 500 }
    );
  }
}