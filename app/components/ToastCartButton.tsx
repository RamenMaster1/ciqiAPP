"use client";
import { useToast } from "@/components/ui/use-toast";
// import { AddToCart } from ... // 暂时注释掉 Redux 的 Action，如果不想改 Slice
import { ShoppingCart } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface SessionUser {
  id: string;
}

const ToastCartButton = ({ product }: any) => {
  const { data: session } = useSession();
  const { push } = useRouter();
  const { toast } = useToast();
  // const dispatch = useAppDispatch(); // 暂时不用 dispatch
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLoading(true);

    if (!session?.user) {
      toast({ title: "请先登录" });
      setIsLoading(false);
      return push("/login");
    }

    try {
      // 🟢 直接调用 API，绕过 Redux Slice 可能存在的解析问题
      const response = await fetch("/api/add-to-cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: (session.user as SessionUser).id,
          productId: product.id,
          quantity: 1,
          color: "默认",
          size: "均码",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Added to Cart",
          description: `${product.name} 已添加`,
          style: { backgroundColor: "#4ade80", color: "#fff" },
        });
        // 可以在这里做一些刷新购物车数量的操作
      } else {
        throw new Error(data.message || "添加失败");
      }
    } catch (error: any) {
      console.error("前端添加购物车出错:", error);
      toast({
        title: "添加失败",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="mt-4 py-2 px-4 bg-black text-white rounded-lg flex items-center justify-center hover:bg-gray-900 transition-colors sm:w-auto"
      disabled={isLoading}
    >
      {isLoading ? (
        <span className="text-sm">处理中...</span>
      ) : (
        <>
          <ShoppingCart className="w-5 h-5 mr-2" />
          <span className="font-medium">Add to Cart</span>
        </>
      )}
    </button>
  );
};

export default ToastCartButton;