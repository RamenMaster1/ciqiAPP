"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import Image from "next/image";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

interface CartItem {
  id: string;
  quantity: number;
  product: {
    name: string;
    price: number;
    mainImage: string;
  };
}

const CheckOutForm = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const { toast } = useToast();
  
  const stripe = useStripe();
  const elements = useElements();
  
  const [loading, setLoading] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  // 表单数据状态
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    province: "",
    city: "",
    district: "",
    address: "",
    zipCode: "",
  });

  // 加载初始数据
  useEffect(() => {
    if (session?.user) {
      setFormData((prev) => ({ ...prev, name: session.user?.name || "" }));
      fetch("/api/get-cart", {
        method: "POST",
        body: JSON.stringify({ userId: (session.user as any).id }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.items) {
            setCartItems(data.items);
            const total = data.items.reduce(
              (sum: number, item: any) => sum + item.product.price * item.quantity,
              0
            );
            setTotalPrice(total);
          }
        });
    }
  }, [session]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    // 1. 本地校验：确保所有字段都填了
    if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.zipCode) {
      toast({ title: "Please fill in all shipping details", variant: "destructive" });
      return;
    }

    setLoading(true);

    try {
      // 2. 先去 Stripe 确认扣款
      const { error: paymentError } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + "/order",
        },
        redirect: "if_required",
      });

      if (paymentError) {
        throw new Error(paymentError.message);
      }

      // 3. 扣款成功，向后端创建订单
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: (session?.user as any).id,
          ...formData, // 发送填写的地址信息
        }),
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: "Payment Successful!",
          description: "Thank you for your purchase.",
          style: { backgroundColor: "#4ade80", color: "#fff" },
        });
        router.push("/order");
      } else {
        throw new Error(result.message || "Failed to create order");
      }

    } catch (error: any) {
      console.error(error);
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!session) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 min-h-screen">
      <h1 className="text-3xl font-bold font-serif mb-10 text-center text-white">Secure Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* 左侧：表单区域 */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* 🟢 找回的输入框代码 (Shipping Information) */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-gray-700 pb-2">Shipping Information</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                  <input required name="name" value={formData.name} onChange={handleInputChange} 
                    className="w-full bg-[#1a1a1a] border border-gray-700 text-white rounded-md px-4 py-2 focus:ring-amber-500 focus:border-amber-500" placeholder="Receiver Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                  <input required name="phone" value={formData.phone} onChange={handleInputChange} 
                    className="w-full bg-[#1a1a1a] border border-gray-700 text-white rounded-md px-4 py-2" placeholder="Phone Number" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Province</label>
                  <input required name="province" value={formData.province} onChange={handleInputChange} 
                    className="w-full bg-[#1a1a1a] border border-gray-700 text-white rounded-md px-4 py-2" placeholder="Province" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">City</label>
                  <input required name="city" value={formData.city} onChange={handleInputChange} 
                    className="w-full bg-[#1a1a1a] border border-gray-700 text-white rounded-md px-4 py-2" placeholder="City" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">District</label>
                  <input name="district" value={formData.district} onChange={handleInputChange} 
                    className="w-full bg-[#1a1a1a] border border-gray-700 text-white rounded-md px-4 py-2" placeholder="District" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Detailed Address</label>
                <input required name="address" value={formData.address} onChange={handleInputChange} 
                  className="w-full bg-[#1a1a1a] border border-gray-700 text-white rounded-md px-4 py-2" placeholder="Street, Building, Room No." />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Zip Code</label>
                <input required name="zipCode" value={formData.zipCode} onChange={handleInputChange} 
                  className="w-full bg-[#1a1a1a] border border-gray-700 text-white rounded-md px-4 py-2" placeholder="Postal Code" />
              </div>
            </div>

            {/* 支付组件区域 */}
            <div className="bg-[#1a1a1a] p-6 rounded-lg border border-gray-700 shadow-sm mt-8">
              <h2 className="text-xl font-bold mb-4 flex items-center text-white">
                <span>Payment Details</span>
                <span className="ml-2 text-xs bg-green-900 text-green-100 px-2 py-1 rounded">SSL Secure</span>
              </h2>
              {/* Stripe 输入框 */}
              <div className="min-h-[200px]">
                 <PaymentElement id="payment-element" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !stripe}
              className="w-full mt-8 bg-amber-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-amber-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Processing..." : `Pay ¥${totalPrice.toLocaleString()}`}
            </button>
          </form>
        </div>

        {/* 右侧：订单概览 */}
        <div className="bg-[#1a1a1a] p-6 rounded-xl h-fit sticky top-10 border border-gray-700">
          <h2 className="text-lg font-bold mb-4 text-white">In Your Cart</h2>
          <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-center bg-[#252525] p-3 rounded-lg shadow-sm">
                <div className="relative w-16 h-16 rounded-md overflow-hidden bg-gray-800">
                  <Image src={item.product.mainImage} alt={item.product.name} fill className="object-cover" />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-bold text-gray-200">{item.product.name}</p>
                  <p className="text-gray-500">Qty: {item.quantity}</p>
                </div>
                <p className="font-medium text-amber-500">¥{(item.product.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-700 pt-4 space-y-2">
             <div className="flex justify-between text-gray-400">
               <span>Subtotal</span>
               <span>¥{totalPrice.toLocaleString()}</span>
             </div>
             <div className="flex justify-between text-xl font-bold text-white pt-2">
               <span>Total to Pay</span>
               <span>¥{totalPrice.toLocaleString()}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOutForm;