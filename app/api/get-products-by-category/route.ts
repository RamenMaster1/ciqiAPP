import { NextRequest, NextResponse } from "next/server";
import { prismaDB } from "@/db/db.config";

export const dynamic = "force-dynamic";

// 模拟测试产品数据
const MOCK_PRODUCTS = [
  // 茶具系列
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
    id: "prod-6",
    name: "紫砂壶茶具套装",
    description: "紫砂壶搭配瓷杯，适合品茗聚会",
    price: 560.00,
    mainImage: "/images/products/tea-set-02.jpg",
    otherImages: null,
    category: "茶具系列",
    quantity: 30,
    porcelainType: "紫砂+瓷",
    dynasty: "现代",
    craftsman: "陶艺师",
    isFeatured: false,
    isAntique: false,
    createdAt: new Date(),
  },
  // 花瓶摆件
  {
    id: "prod-2",
    name: "景德镇花瓶",
    description: "精美手绘花瓶，适合家居装饰",
    price: 520.00,
    mainImage: "/images/products/vase-01.jpg",
    otherImages: null,
    category: "花瓶摆件",
    quantity: 20,
    porcelainType: "粉彩瓷",
    dynasty: "现代",
    craftsman: "高级工匠",
    isFeatured: true,
    isAntique: false,
    createdAt: new Date(),
  },
  {
    id: "prod-8",
    name: "青花瓷梅瓶",
    description: "经典青花瓷，瓶身修长，适合插花",
    price: 399.00,
    mainImage: "/images/products/vase-02.jpg",
    otherImages: null,
    category: "花瓶摆件",
    quantity: 15,
    porcelainType: "青花瓷",
    dynasty: "现代",
    craftsman: "景德镇工匠",
    isFeatured: false,
    isAntique: false,
    createdAt: new Date(),
  },
  // 餐具套装
  {
    id: "prod-3",
    name: "中式餐具套装",
    description: "高温烧制，健康环保，适合家庭聚餐",
    price: 399.00,
    mainImage: "/images/products/dinnerware-01.jpg",
    otherImages: null,
    category: "餐具套装",
    quantity: 35,
    porcelainType: "白瓷",
    dynasty: "现代",
    craftsman: "景德镇工匠",
    isFeatured: false,
    isAntique: false,
    createdAt: new Date(),
  },
  {
    id: "prod-10",
    name: "青花瓷餐盘套装",
    description: "青花瓷工艺，适合宴请宾客",
    price: 468.00,
    mainImage: "/images/products/dinnerware-02.jpg",
    otherImages: null,
    category: "餐具套装",
    quantity: 25,
    porcelainType: "青花瓷",
    dynasty: "现代",
    craftsman: "景德镇工匠",
    isFeatured: false,
    isAntique: false,
    createdAt: new Date(),
  },
  // 文玩把件
  {
    id: "prod-4",
    name: "瓷质文玩把件",
    description: "文人雅玩，掌中珍品，收藏佳选",
    price: 188.00,
    mainImage: "/images/products/collectibles-01.jpg",
    otherImages: null,
    category: "文玩把件",
    quantity: 40,
    porcelainType: "五彩瓷",
    dynasty: "现代",
    craftsman: "资深工匠",
    isFeatured: false,
    isAntique: false,
    createdAt: new Date(),
  },
  {
    id: "prod-12",
    name: "青花瓷印章把件",
    description: "青花瓷雕刻，文房雅玩，收藏佳品",
    price: 158.00,
    mainImage: "/images/products/collectibles-02.jpg",
    otherImages: null,
    category: "文玩把件",
    quantity: 22,
    porcelainType: "青花瓷",
    dynasty: "现代",
    craftsman: "青年工匠",
    isFeatured: false,
    isAntique: false,
    createdAt: new Date(),
  },
  // 酒具系列
  {
    id: "prod-5",
    name: "青花瓷酒具套装",
    description: "把酒言欢，器有灵犀，送礼佳品",
    price: 288.00,
    mainImage: "/images/products/wine-set-01.jpg",
    otherImages: null,
    category: "酒具系列",
    quantity: 18,
    porcelainType: "青花瓷",
    dynasty: "现代",
    craftsman: "景德镇工匠",
    isFeatured: true,
    isAntique: false,
    createdAt: new Date(),
  },
  {
    id: "prod-14",
    name: "玲珑瓷酒杯对",
    description: "玲珑瓷酒杯，通透雅致，适合小酌",
    price: 99.00,
    mainImage: "/images/products/wine-set-02.jpg",
    otherImages: null,
    category: "酒具系列",
    quantity: 36,
    porcelainType: "玲珑瓷",
    dynasty: "现代",
    craftsman: "青年工匠",
    isFeatured: false,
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
