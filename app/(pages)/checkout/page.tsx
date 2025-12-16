"use client";
import CheckOutForm from "@/app/components/CheckOutForm";
import React, { useEffect, useState, useMemo } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe, StripeElementsOptions } from "@stripe/stripe-js";
import { useSession } from "next-auth/react";

// 加载 Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const CheckOut = () => {
  const { data: session } = useSession();
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    // 🟢 关键修复：只有当 clientSecret 为空时才请求，防止无限循环
    if (session?.user && !clientSecret) {
      fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: (session.user as any).id }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.clientSecret) {
            setClientSecret(data.clientSecret);
          }
        })
        .catch((err) => console.error("Error fetching payment intent:", err));
    }
  }, [session, clientSecret]);

  // 🟢 关键修复：使用 useMemo 缓存 options，防止 Elements 组件反复重置
  const options: StripeElementsOptions = useMemo(() => ({
    clientSecret,
    appearance: {
      theme: 'night', // 适配你的黑色主题
      labels: 'floating',
    },
  }), [clientSecret]);

  if (!clientSecret) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="text-white text-lg animate-pulse">Loading Secure Payment...</div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={options}>
      <CheckOutForm />
    </Elements>
  );
};

export default CheckOut;