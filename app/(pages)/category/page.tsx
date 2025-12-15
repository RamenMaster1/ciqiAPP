// app/category/page.tsx
import { Metadata } from "next";
// 🟢 修改：直接引用 CateComp，而不是引用那个中间组件 Categories
import CateComp from "@/app/components/CateComp"; 

export const metadata: Metadata = {
  title: "Browse Product Categories",
  description: "Explore all of our exquisite porcelain categories",
};

const Category = () => {
  // 🟢 传入空字符串，表示显示所有分类或默认视图
  return <CateComp cat="" />;
};

export default Category;
