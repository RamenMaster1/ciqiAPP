// import CateComp from "@/app/components/CateComp";

// type Props = {
//   params: {
//     cate: string;
//   };
// };

// const CategoryPage = ({ params }: Props) => {
//   // 直接传递 params.cate 字符串值
//   return <CateComp cat={params.cate} />;
// };

// export default CategoryPage;

// app/category/cate.tsx
"use client"; // 1. 声明为客户端组件

import CateComp from "@/app/components/CateComp";
import { useParams } from "next/navigation"; // 2. 引入 useParams

const CategoryPage = () => {
  const params = useParams();
  
  // 3. 安全获取 cate 参数。
  // 如果在 /category 根路径，params.cate 为空，则 cat 默认为 "" (显示全部)
  // decodeURIComponent 用于正确解析中文 URL (比如 /category/茶具)
  const category = params?.cate ? decodeURIComponent(String(params.cate)) : "";

  return <CateComp cat={category} />;
};

export default CategoryPage;