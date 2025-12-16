"use client";

import { useEffect, useState } from "react";
import { useGetAllProductsQuery } from "@/providers/toolkit/features/GetAllProductsSlice";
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

const HomeProducts = () => {
  const { data, error, isLoading } = useGetAllProductsQuery();
  const [randomProducts, setRandomProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (data) {
      // Check the structure of data
      let products = data;
      
      // If data has a data property, use it
      if (data.data && Array.isArray(data.data)) {
        products = data.data;
      }
      // If data itself is an array, use it directly
      else if (!Array.isArray(data)) {
        console.warn("Incorrect data format returned by API:", data);
        return;
      }

      // Shuffle the array and select the top 8
      const shuffledData = shuffleArray([...products]);
      const selectedData = shuffledData.slice(0, 8);
      setRandomProducts(selectedData);
    }
  }, [data]);

  function shuffleArray(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  if (isLoading) return <ProductsSkeletons />;
  
  if (error) {
    console.error("Error loading products:", error);
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-500 mb-4">
          Failed to Load Products
        </h1>
        <p className="text-gray-600">
          Please check your network connection or try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Title area */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-600"></div>
          <span className="mx-4 text-amber-600 text-sm tracking-[0.3em] font-serif">
            FEATURED PRODUCTS
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-600"></div>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
          Featured Porcelain
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Selected works from master artisans of Jingdezhen, each piece is a work of art.
        </p>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {randomProducts.length > 0 ? (
          randomProducts.map((product, index) => (
            <ProductCard key={product.id || index} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="text-6xl mb-4">🏺</div>
            <h3 className="text-xl font-bold text-gray-400 mb-2">
              No Products Available
            </h3>
            <p className="text-gray-500">
              Stay tuned for more exquisite porcelain pieces coming soon.
            </p>
          </div>
        )}
      </div>

      {/* View more button */}
      {randomProducts.length > 0 && (
        <div className="text-center mt-12">
          <a
            href="/products"
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold rounded-lg hover:from-amber-700 hover:to-amber-800 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <span>View All Products</span>
            <svg
              className="ml-2 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      )}
    </div>
  );
};

export default HomeProducts;
