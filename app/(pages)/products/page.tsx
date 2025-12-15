import AllProduct from "@/app/components/AllProducts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Products - Yuhonglin Porcelain",
  description: "Browse all products from Yuhonglin Porcelain, featuring high-quality Jingdezhen porcelain",
};

const AllProducts = () => {
  // AllProduct 组件期待 cat 参数，但产品页面不需要分类筛选
  // 所以我们需要修改 AllProducts 组件，或者创建新的产品页面
  return (
    <div className="min-h-screen">
      <AllProduct cat="" /> {/* 传递空字符串表示显示所有产品 */}
    </div>
  );
};

export default AllProducts;
