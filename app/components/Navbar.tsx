"use client";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Menu, X, Phone, Mail } from "lucide-react";
import { Link } from "next-view-transitions";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useToast } from "@/components/ui/use-toast";

interface User {
  isAdmin: boolean;
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const toggleDropdown = () => setIsOpen(!isOpen);
  const { data: session } = useSession();
  const { toast } = useToast();
  const router = useRouter();

  const Admin = session?.user ? (session.user as User).isAdmin : false;

  // 顶部滚动公告
  const messages = [
    "🎉 景德镇直供，品质保证 | 满999元包邮",
    "🏺 新品上架：明代青花系列限量发售",
    "🍵 精品茶具套装8折优惠中",
    "👑 VIP会员专享：古董臻品优先购买权",
    "🎨 支持私人定制 | 传承千年瓷艺之美",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [messages.length]);

  // 监听滚动
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NavLink = ({
    href,
    children,
  }: {
    href: string;
    children: React.ReactNode;
  }) => (
    <Link
      href={href}
      className="block py-2 px-3 text-gray-800 rounded-lg hover:bg-amber-50 hover:text-amber-700 md:hover:bg-transparent transition-colors duration-200 font-medium"
      onClick={() => setIsOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <div className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? "shadow-lg" : "shadow-md"
    } bg-white`}>
      {/* 顶部公告栏 */}
      <div className="w-full py-2.5 text-center bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800">
        <span className="text-xs sm:text-sm tracking-wide font-medium text-white">
          {messages[currentMessageIndex]}
        </span>
      </div>

      {/* 联系信息栏（桌面端显示） */}
      <div className="hidden lg:block bg-stone-50 border-b border-stone-200">
        <div className="max-w-screen-xl mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone size={14} />
                <span>400-XXX-XXXX</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={14} />
                <span>contact@yuhonglin.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-amber-700">景德镇直供 · 匠心传承</span>
            </div>
          </div>
        </div>
      </div>

      {/* 主导航栏 */}
      <nav className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 group"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative">
              <Image
                src="/logo.png" // 替换为你的logo
                alt="御鸿霖瓷器"
                width={50}
                height={50}
                className="w-auto h-10 sm:h-12 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-gray-900 font-serif tracking-wide">
                御鸿霖瓷器
              </span>
              <span className="text-xs text-amber-700 tracking-[0.2em] font-medium">
                YU HONG LIN
              </span>
            </div>
          </Link>

          {/* 桌面端导航菜单 */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <NavLink href="/">首页</NavLink>
            <NavLink href="/products">产品展示</NavLink>
            <NavLink href="/category">分类浏览</NavLink>
            <NavLink href="/featured">精品推荐</NavLink>
            <NavLink href="/antiques">古董臻品</NavLink>
            <NavLink href={session?.user ? "/order" : "/login"}>我的订单</NavLink>
            {Admin && (
              <NavLink href={session?.user ? "/dashboard" : "/login"}>
                管理后台
              </NavLink>
            )}
          </div>

          {/* 右侧操作按钮 */}
          <div className="flex items-center space-x-3 lg:space-x-4">
            {session?.user ? (
              <>
                {/* 购物车图标 */}
                <button
                  className="relative p-2 rounded-full hover:bg-amber-50 transition-colors duration-200 group"
                  onClick={() => {
                    router.push("/cart");
                    setIsOpen(false);
                  }}
                  aria-label="购物车"
                >
                  <ShoppingBag
                    size={24}
                    className="text-gray-700 group-hover:text-amber-700 transition-colors duration-200"
                  />
                  {/* 购物车数量徽章（可以后续添加） */}
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    0
                  </span>
                </button>

                {/* 登出按钮 */}
                <Button
                  className="hidden md:inline-flex bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium px-6"
                  onClick={() => {
                    signOut({ callbackUrl: "/login" });
                    toast({
                      title: "退出成功",
                      description: "您已安全退出账号",
                      duration: 3000,
                      variant: "default",
                      style: { backgroundColor: "#d97706", color: "#fff" },
                    });
                  }}
                >
                  退出登录
                </Button>
              </>
            ) : (
              <Link href="/login" className="hidden md:inline-flex">
                <Button className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium px-6">
                  登录 / 注册
                </Button>
              </Link>
            )}

            {/* 移动端菜单按钮 */}
            <button
              onClick={toggleDropdown}
              className="md:hidden p-2 rounded-lg hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-200 transition-colors duration-200"
              aria-label="菜单"
            >
              {isOpen ? (
                <X size={24} className="text-gray-700" />
              ) : (
                <Menu size={24} className="text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* 移动端下拉菜单 */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-4 pb-6 space-y-2">
              <NavLink href="/">首页</NavLink>
              <NavLink href="/products">产品展示</NavLink>
              <NavLink href="/category">分类浏览</NavLink>
              <NavLink href="/featured">精品推荐</NavLink>
              <NavLink href="/antiques">古董臻品</NavLink>
              <NavLink href={session?.user ? "/order" : "/login"}>
                我的订单
              </NavLink>
              {Admin && (
                <NavLink href={session?.user ? "/dashboard" : "/login"}>
                  管理后台
                </NavLink>
              )}
              
              {/* 移动端登录/登出 */}
              <div className="pt-4 border-t border-gray-200">
                {session?.user ? (
                  <Button
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium"
                    onClick={() => {
                      signOut({ callbackUrl: "/login" });
                      setIsOpen(false);
                      toast({
                        title: "退出成功",
                        description: "您已安全退出账号",
                        duration: 3000,
                        style: { backgroundColor: "#d97706", color: "#fff" },
                      });
                    }}
                  >
                    退出登录
                  </Button>
                ) : (
                  <Link href="/login" className="block">
                    <Button className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium">
                      登录 / 注册
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;