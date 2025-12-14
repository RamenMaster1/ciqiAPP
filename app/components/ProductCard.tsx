// app/components/ProductCard.tsx
"use client"; // 确保有这一行

import Image from "next/image";
import ToastCartButton from "./ToastCartButton";
import { Link } from "next-view-transitions";
import { motion } from "framer-motion";

type Product = {
  id: string; // 注意：Prisma中如果是MongoDB，ID通常是string类型
  name: string;
  price: number;
  mainImage: string;
  otherImages?: string | null; // 🟢 修改：标记为可选或可能为null
  porcelainType?: string;
  craftsman?: string;
  isAntique?: boolean;
  isFeatured?: boolean;
};

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <motion.div
      className="w-full mx-auto my-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
    >
      <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-white group border border-stone-100">
        {/* 标签 */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.isAntique && (
            <span className="px-3 py-1 bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xs font-bold rounded-full shadow-lg backdrop-blur-sm">
              古董臻品
            </span>
          )}
          {product.isFeatured && (
            <span className="px-3 py-1 bg-gradient-to-r from-red-600 to-red-700 text-white text-xs font-bold rounded-full shadow-lg backdrop-blur-sm">
              精品推荐
            </span>
          )}
          {product.porcelainType && (
            <span className="px-3 py-1 bg-white/90 text-gray-800 text-xs font-medium rounded-full shadow backdrop-blur-sm border border-stone-200">
              {product.porcelainType}
            </span>
          )}
        </div>

        {/* 图片区域 */}
        <Link
          href={`/products/${product.id}`}
          className="block relative w-full h-80 sm:h-96 overflow-hidden bg-stone-100"
        >
          {/* 主图 - 🟢 增加保护：如果有值才渲染 */}
          {product.mainImage ? (
            <Image
              width={1000}
              height={1200}
              src={product.mainImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:opacity-0 group-hover:scale-110"
              priority // 首屏图片建议加 priority
            />
          ) : (
             // 备用：如果主图也没填（虽然理论上必须填），显示一个灰色占位块
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                暂无图片
            </div>
          )}

          {/* 副图 - 🟢 修复点：必须判断 otherImages 是否存在 */}
          {product.otherImages ? (
            <Image
              width={1000}
              height={1200}
              src={product.otherImages}
              alt={`${product.name} - 细节`}
              className="w-full h-full object-cover absolute top-0 left-0 transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100 scale-100 group-hover:scale-110"
            />
          ) : (
            // 如果没有副图，悬停时可以显示主图的放大版，或者什么都不做
            <div className="w-full h-full absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/5" />
          )}
          
          {/* 渐变遮罩 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* 快速查看按钮 */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
            <motion.div
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/95 backdrop-blur-md text-amber-900 px-6 py-3 rounded-full font-serif font-medium shadow-xl border border-amber-100"
            >
              查看详情
            </motion.div>
          </div>
        </Link>

        {/* 产品信息 */}
        <div className="p-5 space-y-3 bg-white">
          {/* 产品名称 */}
          <Link href={`/products/${product.id}`}>
            <h2 className="text-lg md:text-xl font-bold text-gray-900 hover:text-amber-700 transition-colors duration-200 line-clamp-1 font-serif">
              {product.name}
            </h2>
          </Link>

          {/* 工艺师信息 */}
          {product.craftsman && (
            <p className="text-sm text-gray-500 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2"></span>
              工艺师：{product.craftsman}
            </p>
          )}

          {/* 价格和按钮 */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-3">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 mb-0.5">RMB</span>
              <div className="flex items-baseline">
                <span className="text-2xl font-bold text-amber-700 font-serif">
                  ¥{product.price.toLocaleString()}
                </span>
                {product.isAntique && (
                  <span className="ml-1 text-xs text-gray-400 font-normal">起</span>
                )}
              </div>
            </div>

            {/* 加入购物车按钮 */}
            <ToastCartButton product={product} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;