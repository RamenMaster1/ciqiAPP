"use client";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import ProductsSkeletons from "../temp/ProductsSkeletons";

type Product = {
  id: number;
  name: string;
  price: number;
  mainImage: string;
  otherImages: string;
  porcelainType?: string;
  craftsman?: string;
  isAntique?: boolean;
  isFeatured?: boolean;
};

const AllProduct = ({ cat }: { cat: string }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await fetch("/api/get-products-by-category", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ category: cat }), // 修改这里：使用 category 而不是 cate
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        
        let productsData = [];
        if (result.data && Array.isArray(result.data)) {
          productsData = result.data;
        } else if (result.products && Array.isArray(result.products)) {
          productsData = result.products;
        } else if (Array.isArray(result)) {
          productsData = result;
        }
        
        setProducts(productsData);
      } catch (err: any) {
        console.error("获取产品失败:", err);
        setError(err.message || "获取产品失败");
      } finally {
        setIsLoading(false);
      }
    };

    if (cat) {
      fetchProducts();
    }
  }, [cat]);

  const sortedAndFilteredProducts = useMemo(() => {
    if (!products || products.length === 0) return [];

    let filtered = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sorted = [...filtered].sort((a, b) => {
      switch (sortOption) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name, "zh-CN");
        case "name-desc":
          return b.name.localeCompare(a.name, "zh-CN");
        default:
          return 0;
      }
    });

    return sorted;
  }, [products, searchTerm, sortOption]);

  if (isLoading) {
    return <ProductsSkeletons />;
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-red-600 mb-2">加载失败</h2>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
        >
          重新加载
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-serif">
          {cat}
        </h1>
        <p className="text-gray-600">
          共 {products.length} 件产品
        </p>
      </div>

      {products.length > 0 && (
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="w-full sm:w-96">
            <input
              type="text"
              placeholder="搜索产品名称..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>

          <div className="w-full sm:w-auto flex items-center gap-2">
            <label className="text-gray-700 font-medium whitespace-nowrap">
              排序：
            </label>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            >
              <option value="default">默认排序</option>
              <option value="price-low">价格从低到高</option>
              <option value="price-high">价格从高到低</option>
              <option value="name-asc">名称 A-Z</option>
              <option value="name-desc">名称 Z-A</option>
            </select>
          </div>
        </div>
      )}

      {sortedAndFilteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sortedAndFilteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🏺</div>
          <h3 className="text-xl font-bold text-gray-400 mb-2">
            {searchTerm ? "未找到匹配的产品" : "该分类暂无产品"}
          </h3>
          <p className="text-gray-500">
            {searchTerm
              ? "请尝试其他搜索关键词"
              : "敬请期待更多精美瓷器上架"}
          </p>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              清除搜索
            </button>
          )}
        </div>
      )}

      {products.length > 0 && (
        <div className="mt-12 p-6 bg-amber-50 rounded-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-2 font-serif">
            关于{cat}
          </h2>
          <p className="text-gray-700">
            {getCategoryDescription(cat)}
          </p>
        </div>
      )}
    </div>
  );
};

function getCategoryDescription(category: string): string {
  const descriptions: Record<string, string> = {
    "茶具系列": "精选景德镇茶具，每一件都是匠心之作。从茶壶、茶杯到茶盘，将传统工艺与现代审美完美结合。",
    "花瓶摆件": "精美瓷器花瓶和摆件，为您的居室增添艺术气息。每一件都是独特的艺术品。",
    "餐具套装": "高品质瓷器餐具，让每一餐都充满仪式感。安全环保，经久耐用。",
    "文玩把件": "传统文人雅玩，可把玩可收藏。工艺精湛，极具艺术价值。",
    "酒具系列": "传统酒器，品酒论道之佳器。让把酒言欢更添雅致。",
    "古董臻品": "精选古董瓷器，每一件都是历史的见证。收藏价值极高。",
    "青花瓷": "经典青花瓷器，釉下彩绘，色彩永不褪色。传承千年的东方美学。",
    "粉彩瓷": "清代宫廷御用粉彩瓷，色彩柔和细腻，画工精美绝伦。",
  };

  return descriptions[category] || "精选瓷器产品，传承中国千年陶瓷文化。";
}

export default AllProduct;