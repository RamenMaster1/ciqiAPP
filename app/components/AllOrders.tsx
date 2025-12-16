"use client";

import { GetOrders } from "@/providers/toolkit/features/GetOrdersSlice";
import {
  useAppDispatch,
  useAppSelector,
} from "@/providers/toolkit/hooks/hooks";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useEffect } from "react";
import OrderSkeletons from "../temp/OrderSkeletons";

interface User {
  id: string;
}

// 🟢 修改 1: 这里的接口定义也可以改成小写，方便统一，虽然主要是下面的使用处要改
interface Product {
  name: string;
  price: number;
  mainImage: string;
}

interface Address {
  firstName: string; // 注意：后端现在存的是 name，如果这里显示不出来，可能需要改成 name
  lastName: string;
  address: string;
  city: string;
  state: string; // 后端存的是 province
  zip: string;   // 后端存的是 zipCode
  // 为了兼容你的旧代码，这里先保持原样，但下面的渲染逻辑最好做个 fallback
}

interface Order {
  id: string;
  quantity: number;
  product: Product; // 🟢 修改 2: 这里的 Key 必须是小写 product，匹配后端
  address: any;     // 暂时用 any 避免类型冲突，因为后端返回的字段名变了
  createdAt: string;
  status: string;
  totalAmount?: number; // 添加 totalAmount 字段
}

interface OrdersState {
  orders: Order[];
  loading: boolean;
}

const AllOrders = () => {
  const { data: session } = useSession();
  const userId = session?.user ? (session.user as User).id : null;
  const dispatch = useAppDispatch();
  const ordersState = useAppSelector(
    (state: { orders: OrdersState }) => state.orders
  );

  useEffect(() => {
    if (userId) {
      dispatch(GetOrders(userId as string));
    }
  }, [dispatch, userId]);

  const { orders, loading } = ordersState;

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <OrderSkeletons />
      </div>
    );
  }

  if (!loading && (!orders || orders.length === 0)) {
    return (
      <div className="text-center py-20 bg-stone-50 rounded-lg mx-4 mt-8">
        <p className="text-xl text-gray-500 mb-4">No orders yet</p>
        <p className="text-gray-400">Go pick some porcelain items you like!</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center font-serif">My Orders</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order: any) => (
          <div key={order.id} className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-md transition-shadow">
            
            {/* 图片区域 */}
            <div className="w-full h-56 bg-gray-50 relative">
              {/* 🟢 修改 3: 使用 order.product (小写) 并加上 ?. 安全链 */}
              {order.product?.mainImage ? (
                <Image
                  src={order.product.mainImage}
                  alt={order.product.name || "Product"}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No image available
                </div>
              )}
            </div>

            {/* 内容区域 */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                {/* 🟢 修改 4: 使用 order.product (小写) */}
                <h2 className="text-lg font-bold font-serif text-gray-900 line-clamp-1">
                  {order.product?.name || "Unknown Product"}
                </h2>
                <span className="px-2 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded">
                  {order.status}
                </span>
              </div>

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <p className="flex justify-between">
                  <span>Unit Price:</span>
                  {/* 🟢 修改 5: 使用 order.product (小写) */}
                  <span>¥{order.product?.price?.toLocaleString() || 0}</span>
                </p>
                <p className="flex justify-between">
                  <span>Quantity:</span>
                  <span>x {order.quantity}</span>
                </p>
                <p className="flex justify-between pt-2 border-t font-bold text-gray-900">
                  <span>Total:</span>
                  <span>¥{order.totalAmount?.toLocaleString() || (order.product?.price * order.quantity).toLocaleString()}</span>
                </p>
              </div>

              <div className="bg-gray-50 p-3 rounded text-xs text-gray-500 space-y-1">
                <p className="font-semibold text-gray-700 mb-1">Shipping Information:</p>
                {/* 🟢 修改 6: 适配新的地址字段 (name, phone, province...) */}
                <p>
                  {order.address?.name || order.address?.firstName} {order.address?.phone}
                </p>
                <p className="line-clamp-2">
                  {order.address?.province || order.address?.state} {order.address?.city} {order.address?.address}
                </p>
              </div>

              <div className="mt-4 text-xs text-gray-400 text-center">
                Order Date: {new Date(order.createdAt).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllOrders;
