"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "next-view-transitions";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      name: "WeChat",
      href: "#",
      icon: (props: any) => (
        <svg viewBox="0 0 48 48" fill="none" {...props}>
          <rect width="48" height="48" rx="12" fill="#1AAD19"/>
          <circle cx="17" cy="22" r="7" fill="#fff"/>
          <circle cx="31" cy="28" r="9" fill="#fff"/>
          <circle cx="15.5" cy="21.5" r="1.5" fill="#1AAD19"/>
          <circle cx="20.5" cy="21.5" r="1.5" fill="#1AAD19"/>
          <circle cx="28.5" cy="27.5" r="1.5" fill="#1AAD19"/>
          <circle cx="33.5" cy="27.5" r="1.5" fill="#1AAD19"/>
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "#",
      icon: (props: any) => (
        <svg viewBox="0 0 48 48" fill="none" {...props}>
          <rect width="48" height="48" rx="12" fill="#1DA1F2"/>
          <path d="M36 18.1c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.2 1.6-2-0.7.4-1.5.7-2.3.9-0.7-.7-1.7-1.2-2.7-1.2-2.1 0-3.7 2-3.2 4-3-.1-5.7-1.6-7.5-3.8-0.3.5-0.5 1.2-0.5 1.8 0 1.3.7 2.4 1.7 3-0.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.3 3 3.7-0.3.1-0.6.2-1 .2-0.2 0-0.5 0-0.7-.1 0.5 1.5 2 2.6 3.7 2.6-1.4 1.1-3.1 1.7-5 1.7-0.3 0-0.6 0-0.9-.1 1.8 1.1 3.9 1.8 6.1 1.8 7.3 0 11.3-6.1 11.3-11.3v-0.5c0.8-.6 1.4-1.2 1.9-2z" fill="#fff"/>
        </svg>
      ),
    },
    {
      name: "Xiaohongshu",
      href: "#",
      icon: (props: any) => (
        <svg viewBox="0 0 48 48" fill="none" {...props}>
          <rect width="48" height="48" rx="12" fill="#FF1B2A"/>
          <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontFamily="Arial, Helvetica, sans-serif" fontWeight="bold" fontSize="18" fill="#fff">RED</text>
        </svg>
      ),
    },
    {
      name: "Douyin",
      href: "#",
      icon: (props: any) => (
        <svg viewBox="0 0 48 48" fill="none" {...props}>
          <rect width="48" height="48" rx="12" fill="#000"/>
          <path d="M30 14v10.5a6.5 6.5 0 1 1-6.5-6.5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M30 14a6 6 0 0 0 6 6" stroke="#00F2EA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="23.5" cy="31.5" r="2.5" fill="#FE2C55"/>
        </svg>
      ),
    },
  ];

  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Porcelain Culture", href: "/culture" },
    { name: "Custom Services", href: "/custom" },
    { name: "Quality Assurance", href: "/quality" },
    { name: "Shipping Info", href: "/shipping" },
  ];

  const productCategories = [
    { name: "Tea Ware", href: "/category/茶具系列" },
    { name: "Vases & Ornaments", href: "/category/花瓶摆件" },
    { name: "Dinnerware Sets", href: "/category/餐具套装" },
    { name: "Collectibles", href: "/category/文玩把件" },
    { name: "Wine Sets", href: "/category/酒具系列" },
  ];

  return (
    <footer className="bg-gradient-to-b from-stone-900 via-stone-800 to-stone-900 text-white">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="mb-6">
            {/* <Image
              src="/logo.png"
              alt="Yuhonglin Porcelain"
              width={60}
              height={60}
              className="mb-4"
            />  */}
              <h3 className="text-lg font-bold font-serif text-amber-400 mb-2 ml-[-1]">
                Yuhonglin Porcelain
              </h3>
              <p className="text-sm text-stone-400 tracking-wider">
                Inheriting the beauty of thousand years of porcelain craftsmanship
              </p>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed mb-6">
              Focused on inheriting and innovating high-quality porcelain from Jingdezhen. Every piece embodies the craftsman‘s effort and wisdom, presenting the essence of Chinese ceramic art.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              {socialLinks.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="w-10 h-10 bg-stone-700 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={item.name}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-400 font-serif">
              Product Categories
            </h3>
            <ul className="space-y-3">
              {productCategories.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-stone-300 hover:text-amber-400 transition duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-amber-400 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-400 font-serif">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-stone-300 hover:text-amber-400 transition duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-amber-400 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-400 font-serif">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <Phone size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-stone-300">Customer Service Hotline</p>
                  <p className="text-white font-medium">400-XXX-XXXX</p>
                  <p className="text-stone-400 text-xs mt-1">Mon-Sun 9:00-21:00</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Mail size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-stone-300">Email</p>
                  <p className="text-white font-medium">contact@yuhonglin.com</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <MapPin size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-stone-300">Address</p>
                  <p className="text-white font-medium">Jingdezhen City, Jiangxi Province</p>
                  <p className="text-white font-medium">Zhu District, Porcelain Avenue XXX</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Decorative Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-stone-700"></div>
      </div>

      {/* Footer Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0">
          <div className="text-center">
            <p className="text-sm text-stone-400">
              &copy; 2024 Yuhonglin Porcelain. All rights reserved.
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Jingdezhen Ceramic Culture Inheritance · Member of China Arts and Crafts Association
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
