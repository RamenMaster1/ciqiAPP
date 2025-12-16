"use client";

import { Link } from "next-view-transitions";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const categories = [
  {
    label: "茶具系列",
    labelEn: "Tea Ware",
    imageUrl: "/images/categories/teaware.jpg", // 你需要在public/images/categories/目录下放置图片
    altText: "瓷器茶具",
    description: "品茗论道，茶器雅集",
    icon: "🍵",
    link: "/category/茶具系列",
  },
  {
    label: "花瓶摆件",
    labelEn: "Vases & Ornaments",
    imageUrl: "/images/categories/vases.jpg",
    altText: "瓷器花瓶",
    description: "居室雅器，艺术点缀",
    icon: "🏺",
    link: "/category/花瓶摆件",
  },
  {
    label: "餐具套装",
    labelEn: "Dinnerware",
    imageUrl: "/images/categories/dinnerware.jpg",
    altText: "瓷器餐具",
    description: "精致餐瓷，品味生活",
    icon: "🍽️",
    link: "/category/餐具套装",
  },
  {
    label: "文玩把件",
    labelEn: "Collectibles",
    imageUrl: "/images/categories/collectibles.jpg",
    altText: "瓷器文玩",
    description: "文人雅玩，掌中珍品",
    icon: "🎋",
    link: "/category/文玩把件",
  },
  {
    label: "酒具系列",
    labelEn: "Wine Sets",
    imageUrl: "/images/categories/winesets.jpg",
    altText: "瓷器酒具",
    description: "把酒言欢，器有灵犀",
    icon: "🍶",
    link: "/category/酒具系列",
  },
  {
    label: "古董臻品",
    labelEn: "Antiques",
    imageUrl: "/images/categories/antiques.jpg",
    altText: "古董瓷器",
    description: "传世珍藏，历史瑰宝",
    icon: "👑",
    link: "/category/古董臻品",
  },
];

const Category = () => {
  return (
    <section className="bg-gradient-to-b from-amber-50 via-white to-stone-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-600"></div>
            <span className="mx-4 text-amber-600 text-sm tracking-[0.3em] font-serif">
              PORCELAIN COLLECTION
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-600"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">
            Explore Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-500">
              Porcelain Collection
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Inheriting the beauty of millennia-old porcelain craftsmanship, each piece is a work of art. From Jingdezhen's blue and white porcelain to famille rose, we present the essence of Chinese ceramic art.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link href={category.link} className="block">
                <motion.div
                  className="relative group overflow-hidden rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl bg-white"
                  whileHover="hover"
                >
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      width={600}
                      height={400}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                      src={category.imageUrl}
                      alt={category.altText}
                    />
                    {/* 渐变遮罩 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    
                    {/* 图标装饰 */}
                    <div className="absolute top-4 right-4 text-4xl opacity-80 group-hover:opacity-100 transition-opacity">
                      {category.icon}
                    </div>
                  </div>

                  {/* 内容区域 */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                      <p className="text-amber-400 text-sm tracking-wider mb-2 font-serif">
                        {category.labelEn}
                      </p>
                      <h3 className="text-white text-2xl font-bold mb-2 font-serif">
                        {category.label}
                      </h3>
                      <p className="text-gray-200 text-sm mb-4 opacity-90">
                        {category.description}
                      </p>
                    </div>

                    {/* 悬停按钮 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <motion.button
                        whileHover={{
                          scale: 1.05,
                          backgroundColor: "#d97706",
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>Browse {category.label}</span>
                        <svg
                          className="w-4 h-4"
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
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* 装饰性边框 */}
                  <div className="absolute inset-0 border-2 border-amber-600/0 group-hover:border-amber-600/50 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* 底部装饰文字 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 text-sm font-serif italic">
            Millennia of Porcelain Charm · Masterful Inheritance
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Category;
