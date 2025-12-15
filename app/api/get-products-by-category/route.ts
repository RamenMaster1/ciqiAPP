import { NextRequest, NextResponse } from "next/server";
import { prismaDB } from "@/db/db.config";

export const dynamic = "force-dynamic";

// 模拟测试产品数据
const MOCK_PRODUCTS = [
  {
    id: "prod-1",
    name: "青花瓷茶杯",
    description: "传统手绘青花瓷茶杯，采用景德镇传统工艺制作",
    price: 298.00,
    mainImage: "/images/products/tea-set-01.jpg",
    otherImages: null,
    category: "茶具系列",
    quantity: 50,
    porcelainType: "青花瓷",
    dynasty: "现代",
    craftsman: "景德镇工匠",
    isFeatured: true,
    isAntique: false,
    createdAt: new Date(),
  },
  {
    id: "prod-2",
    name: "粉彩装饰盘",
    description: "粉彩绘制，色彩艳丽，工艺精湛",
    price: 450.00,
    mainImage: "/images/products/dinnerware-01.jpg",
    otherImages: null,
    category: "装饰品系列",
    quantity: 30,
    porcelainType: "粉彩瓷",
    dynasty: "清代风格",
    craftsman: "景德镇工匠",
    isFeatured: true,
    isAntique: false,
    createdAt: new Date(),
  },
  {
    id: "prod-3",
    name: "釉里红瓷瓶",
    description: "罕见的釉里红工艺瓷器，具有收藏价值",
    price: 890.00,
    mainImage: "/images/products/vase-01.jpg",
    otherImages: null,
    category: "收藏系列",
    quantity: 10,
    porcelainType: "釉里红",
    dynasty: "元代仿制",
    craftsman: "高级工匠",
    isFeatured: false,
    isAntique: true,
    createdAt: new Date(),
  },
  {
    id: "prod-4",
    name: "白瓷香炉",
    description: "洁白如玉的瓷器香炉，适合收藏和使用",
    price: 380.00,
    mainImage: "/images/products/antiques-01.jpg",
    otherImages: null,
    category: "香道系列",
    quantity: 25,
    porcelainType: "白瓷",
    dynasty: "宋代风格",
    craftsman: "景德镇工匠",
    isFeatured: false,
    isAntique: false,
    createdAt: new Date(),
  },
  {
    id: "prod-5",
    name: "五彩古瓷笔筒",
    description: "五彩绘制，古朴典雅，书房必备",
    price: 520.00,
    mainImage: "/images/products/collectibles-01.jpg",
    otherImages: null,
    category: "文房系列",
    quantity: 15,
    porcelainType: "五彩瓷",
    dynasty: "康熙风格",
    craftsman: "资深工匠",
    isFeatured: true,
    isAntique: false,
    createdAt: new Date(),
  },
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { category } = body;

    // 尝试从数据库获取
    try {
      if (!category) {
        return NextResponse.json(
          { success: true, message: "All products", data: MOCK_PRODUCTS },
          { status: 200 }
        );
      }

      console.log("Querying category:", category);

      const products = await prismaDB.product.findMany({
        where: {
          category: category,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      if (products && products.length > 0) {
        const formattedProducts = products.map((product) => ({
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          mainImage: product.mainImage,
          otherImages: product.otherImages,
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
            message: `Successfully fetched products for the ${category} category`,
            data: formattedProducts,
            total: formattedProducts.length,
            category: category,
          },
          { status: 200 }
        );
      }
    } catch (dbError: any) {
      console.log("Database error, using mock data:", dbError.message);
    }

    // 使用模拟数据 - 如果有分类，过滤模拟数据；否则返回全部
    let filteredProducts = MOCK_PRODUCTS;
    if (category && category.trim()) {
      filteredProducts = MOCK_PRODUCTS.filter((p) => p.category === category);
    }

    return NextResponse.json(
      {
        success: true,
        message: `Successfully fetched products (mock data)`,
        data: filteredProducts,
        total: filteredProducts.length,
        category: category,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error fetching products by category:", error);
    // 返回模拟数据作为后备方案
    return NextResponse.json(
      {
        success: true,
        message: "Successfully fetched products (mock data - fallback)",
        data: MOCK_PRODUCTS,
        total: MOCK_PRODUCTS.length,
      },
      { status: 200 }
    );
  }
}
