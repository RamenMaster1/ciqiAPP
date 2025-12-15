"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { Link } from "next-view-transitions";

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    mainImage: string;
    category: string;
  };
}

const CartPage = () => {
  const { data: session } = useSession();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const fetchCart = async () => {
      if (!session?.user) {
        setIsLoading(false);
        return;
      }
      try {
        const res = await fetch("/api/get-cart", {
          method: "POST",
          body: JSON.stringify({ userId: (session.user as any).id }),
        });
        const data = await res.json();
        if (data.items) setItems(data.items);
      } catch (error) {
        console.error("Failed to load cart", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCart();
  }, [session]);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      // 🟢 关键修改：发送符合 Schema 的数据
      const res = await fetch("/api/order", {
        method: "POST",
        body: JSON.stringify({
          userId: (session?.user as any).id,
          // 下面是模拟数据，必须包含 phone, province, zipCode
          name: session?.user?.name || "Test User",
          phone: "13800138000",   // 新增：Schema 必填
          province: "Jiangxi Province",     // 修改：state -> province
          city: "Jingdezhen City",
          district: "Zhushan District",     // 新增
          address: "888 Zhushan Middle Road",
          zipCode: "333000",      // 修改：zip -> zipCode
        }),
      });

      const result = await res.json();

      if (res.ok) {
        toast({
          title: "Order placed successfully!",
          description: "Redirecting to orders page...",
          style: { backgroundColor: "#4ade80", color: "#fff" },
        });
        // 成功后跳转
        setTimeout(() => {
           router.push("/order"); 
        }, 1000);
      } else {
        throw new Error(result.message || "Checkout failed");
      }
    } catch (error: any) {
      toast({
        title: "Checkout failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (!session) return <div className="p-20 text-center">Please log in first</div>;
  if (isLoading) return <div className="p-20 text-center">Loading your cart...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 font-serif border-b pb-4">My Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-stone-50 rounded-lg">
          <p className="text-gray-500 mb-6 text-lg">Your cart is empty</p>
          <Link href="/category" className="px-8 py-3 bg-amber-600 text-white rounded-full hover:bg-amber-700 transition">
            Browse Porcelain
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：商品列表 */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-stone-100 items-center"
              >
                <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                  <Image
                    src={item.product.mainImage}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 font-serif">{item.product.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{item.product.category}</p>
                </div>

                <div className="text-right">
                  <p className="text-amber-700 font-bold text-lg">
                    ¥{item.product.price.toLocaleString()}
                  </p>
                  <p className="text-gray-400 text-sm">x {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 右侧：结算面板 */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 sticky top-24">
              <h2 className="text-xl font-bold mb-4 font-serif">Order Summary</h2>
              <div className="border-t pt-4 flex justify-between mb-6">
                <span className="text-lg font-bold">Total</span>
                <span className="text-xl font-bold text-amber-600">
                  ¥{items.reduce((sum, item) => sum + item.product.price * item.quantity, 0).toLocaleString()}
                </span>
              </div>
              
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-black text-white py-4 rounded-lg font-bold hover:bg-gray-800 transition-all disabled:opacity-50"
              >
                {isCheckingOut ? "Processing..." : "Checkout Now"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
