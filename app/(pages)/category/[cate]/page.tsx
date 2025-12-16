// import CateComp from "@/app/components/CateComp";

// const page = ({ params }: any) => {
//   return <CateComp cat={params} />;
// };
// export const generateMetadata = ({ params }: any) => {
//   return {
//     title: `${params.cate} category`,
//     description: `Explore the latest in Category ${params.cate}. Find your style today!`,
//   };
// };

// export default page;

// app/category/[cate]/page.tsx
import CateComp from "@/app/components/CateComp";
import { Metadata } from "next";

type Props = {
  params: {
    cate: string;
  };
};

export const generateMetadata = ({ params }: Props): Metadata => {
  const categoryName = decodeURIComponent(params.cate);
  return {
    title: `${categoryName} 系列 - 御鸿霖瓷器`,
    description: `探索 ${categoryName} 系列的精美瓷器产品`,
  };
};

const Page = ({ params }: Props) => {
  // 🟢 修复点：只传递 params.cate 字符串，并进行解码
  const categoryName = decodeURIComponent(params.cate);
  
  return <CateComp cat={categoryName} />;
};

export default Page;