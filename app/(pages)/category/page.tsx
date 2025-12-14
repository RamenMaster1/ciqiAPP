// import { Metadata } from "next";
// import Categories from "./cate";

// export const metadata: Metadata = {
//   title: "Explore Fashion Categories",
//   description:
//     "Discover the latest trends in men's, women's, and children's fashion",
// };
// const Category = () => {
//   return <Categories />;
// };

// export default Category;


// app/category/page.tsx
import { Metadata } from "next";
// 🟢 修改：直接引用 CateComp，而不是引用那个中间组件 Categories
import CateComp from "@/app/components/CateComp"; 

export const metadata: Metadata = {
  title: "产品分类浏览",
  description: "探索我们所有的精美瓷器分类",
};

const Category = () => {
  // 🟢 传入空字符串，表示显示所有分类或默认视图
  return <CateComp cat="" />;
};

export default Category;