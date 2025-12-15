import { NextRequest, NextResponse } from "next/server";
import { prismaDB } from "@/db/db.config";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    // 🟢 修正：删除了 include: { categories: true, user: ... }
    const products = await prismaDB.product.findMany({
      orderBy: {
        createdAt: "desc", 
      },
    });

    if (!products || products.length === 0) {
      return NextResponse.json(
        {
          success: true,
          message: "No products available",
          data: [],
        },
        { status: 200 }
      );
    }

    const formattedProducts = products.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      mainImage: product.mainImage,
      otherImages: product.otherImages,
      
      // 🟢 修正：直接返回 category 字符串
      category: product.category,

      quantity: (product as any).quantity || 0,
      porcelainType: (product as any).porcelainType || "Other",
      dynasty: (product as any).dynasty,
      craftsman: (product as any).craftsman,
      isFeatured: (product as any).isFeatured || false,
      isAntique: (product as any).isAntique || false,
      createdAt: product.createdAt,
    }));

    return NextResponse.json(
      {
        success: true,
        message: "Successfully fetched products",
        data: formattedProducts,
        total: formattedProducts.length,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error fetching product list:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch products",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
