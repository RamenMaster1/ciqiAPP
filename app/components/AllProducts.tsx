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
        // 如果有分类，使用分类 API；否则使用全部产品 API
        const endpoint = cat ? "/api/get-products-by-category" : "/api/get-all-products";
        const method = cat ? "POST" : "GET";
        const options: RequestInit = {
          method: method,
          headers: {
            "Content-Type": "application/json",
          },
        };

        if (cat) {
          options.body = JSON.stringify({ category: cat });
        }

        const response = await fetch(endpoint, options);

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
        console.error("Failed to fetch products:", err);
        setError(err.message || "Failed to fetch products");
      } finally {
        setIsLoading(false);
      }
    };

    // 总是加载产品，无论是否有 cat 参数
    fetchProducts();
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
        <h2 className="text-2xl font-bold text-red-600 mb-2">Load Failed</h2>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
        >
          Reload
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
          Total {products.length} products
        </p>
      </div>

      {products.length > 0 && (
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="w-full sm:w-96">
            <input
              type="text"
              placeholder="Search product name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>

          <div className="w-full sm:w-auto flex items-center gap-2">
            <label className="text-gray-700 font-medium whitespace-nowrap">
              Sort by:
            </label>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Name: A-Z</option>
              <option value="name-desc">Name: Z-A</option>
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
            {searchTerm ? "No matching products found" : "No products in this category"}
          </h3>
          <p className="text-gray-500">
            {searchTerm
              ? "Try other search keywords"
              : "Please look forward to more exquisite porcelain pieces"}
          </p>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              Clear Search
            </button>
          )}
        </div>
      )}

      {products.length > 0 && (
        <div className="mt-12 p-6 bg-amber-50 rounded-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-2 font-serif">
            About {cat}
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
    "Tea Sets": "Selected Jingdezhen tea sets, each a masterpiece. From teapots, cups, to trays, blending traditional craftsmanship with modern aesthetics.",
    "Vases and Figurines": "Exquisite porcelain vases and figurines to add an artistic touch to your space. Each piece is a unique artwork.",
    "Dinnerware Sets": "High-quality porcelain dinnerware to make every meal more ceremonial. Safe, environmentally friendly, and durable.",
    "Collectible Figurines": "Traditional collectible items, perfect for both play and display. The craftsmanship is impeccable, and they hold great artistic value.",
    "Wine Sets": "Traditional wine sets, ideal for appreciating wine and engaging in philosophical discussions, elevating the experience.",
    "Antique Collectibles": "Selected antique porcelain pieces, each a historical witness. They hold high value as collectibles.",
    "Blue and White Porcelain": "Classic blue-and-white porcelain, with underglaze painting that never fades. Inherited from thousands of years of Eastern aesthetics.",
    "Famille Rose Porcelain": "Qing Dynasty palace Famille Rose porcelain, with soft and delicate colors, featuring exquisite artistry.",
  };

  return descriptions[category] || "Selected porcelain products, inheriting the millennia-old Chinese ceramic culture.";
}

export default AllProduct;
