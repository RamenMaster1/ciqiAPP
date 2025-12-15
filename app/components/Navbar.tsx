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

  // Top scroll announcement
  const messages = [
    "🎉 Jingdezhen direct supply, quality guaranteed | Free shipping on orders over ¥999",
    "🏺 New arrivals: Ming Dynasty blue and white series limited edition",
    "🍵 20% off premium tea set collection",
    "👑 VIP members exclusive: priority purchase rights for antique porcelain",
    "🎨 Custom orders available | Inheriting the beauty of thousand-year-old porcelain art",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [messages.length]);

  // Scroll listener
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
      {/* Top announcement bar */}
      <div className="w-full py-2.5 text-center bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800">
        <span className="text-xs sm:text-sm tracking-wide font-medium text-white">
          {messages[currentMessageIndex]}
        </span>
      </div>

      {/* Contact info bar (shown on desktop) */}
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
              <span className="text-amber-700">Direct Supply from Jingdezhen · Master Crafts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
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
                src="/logo.png" // Replace with your logo
                alt="Yuhonglin Porcelain"
                width={50}
                height={50}
                className="w-auto h-10 sm:h-12 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-gray-900 font-serif tracking-wide">
                Yuhonglin Porcelain
              </span>
              <span className="text-xs text-amber-700 tracking-[0.2em] font-medium">
                YU HONG LIN
              </span>
            </div>
          </Link>

          {/* Desktop navigation menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/products">Products</NavLink>
            <NavLink href="/category">Categories</NavLink>
            <NavLink href="/featured">Featured</NavLink>
            <NavLink href="/antiques">Antiques</NavLink>
            <NavLink href={session?.user ? "/order" : "/login"}>My Orders</NavLink>
            {Admin && (
              <NavLink href={session?.user ? "/dashboard" : "/login"}>
                Admin Dashboard
              </NavLink>
            )}
          </div>

          {/* Right side action buttons */}
          <div className="flex items-center space-x-3 lg:space-x-4">
            {session?.user ? (
              <>
                {/* Shopping cart icon */}
                <button
                  className="relative p-2 rounded-full hover:bg-amber-50 transition-colors duration-200 group"
                  onClick={() => {
                    router.push("/cart");
                    setIsOpen(false);
                  }}
                  aria-label="Shopping Cart"
                >
                  <ShoppingBag
                    size={24}
                    className="text-gray-700 group-hover:text-amber-700 transition-colors duration-200"
                  />
                  {/* Shopping cart item count badge (can be added later) */}
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    0
                  </span>
                </button>

                {/* Logout button */}
                <Button
                  className="hidden md:inline-flex bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium px-6"
                  onClick={() => {
                    signOut({ callbackUrl: "/login" });
                    toast({
                      title: "Logout Successful",
                      description: "You have logged out successfully.",
                      duration: 3000,
                      variant: "default",
                      style: { backgroundColor: "#d97706", color: "#fff" },
                    });
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Link href="/login" className="hidden md:inline-flex">
                <Button className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium px-6">
                  Login / Register
                </Button>
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={toggleDropdown}
              className="md:hidden p-2 rounded-lg hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-200 transition-colors duration-200"
              aria-label="Menu"
            >
              {isOpen ? (
                <X size={24} className="text-gray-700" />
              ) : (
                <Menu size={24} className="text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-4 pb-6 space-y-2">
              <NavLink href="/">Home</NavLink>
              <NavLink href="/products">Products</NavLink>
              <NavLink href="/category">Categories</NavLink>
              <NavLink href="/featured">Featured</NavLink>
              <NavLink href="/antiques">Antiques</NavLink>
              <NavLink href={session?.user ? "/order" : "/login"}>My Orders</NavLink>
              {Admin && (
                <NavLink href={session?.user ? "/dashboard" : "/login"}>
                  Admin Dashboard
                </NavLink>
              )}
              
              {/* Mobile login/logout */}
              <div className="pt-4 border-t border-gray-200">
                {session?.user ? (
                  <Button
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium"
                    onClick={() => {
                      signOut({ callbackUrl: "/login" });
                      setIsOpen(false);
                      toast({
                        title: "Logout Successful",
                        description: "You have logged out successfully.",
                        duration: 3000,
                        style: { backgroundColor: "#d97706", color: "#fff" },
                      });
                    }}
                  >
                    Logout
                  </Button>
                ) : (
                  <Link href="/login" className="block">
                    <Button className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium">
                      Login / Register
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
