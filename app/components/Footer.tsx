"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "next-view-transitions";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      name: "微信公众号",
      href: "#",
      icon: (props: any) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18z"/>
          <path d="M15.308 9.537c-1.632 0-3.166.467-4.266 1.27-.892.652-1.545 1.508-1.868 2.445-.315.918-.298 1.903.064 2.798.36.893 1.021 1.663 1.885 2.195 1.093.675 2.512 1.027 3.977 1.027.722 0 1.447-.081 2.145-.25a.58.58 0 0 1 .48.066l1.276.747a.218.218 0 0 0 .112.036c.109 0 .194-.099.194-.198 0-.048-.02-.095-.032-.143l-.261-.988a.396.396 0 0 1 .143-.446c1.226-.943 1.947-2.23 1.947-3.677 0-2.713-2.604-4.882-5.796-4.882zm-2.523 3.182c.43 0 .778.358.778.798 0 .44-.348.797-.778.797a.789.789 0 0 1-.779-.797c0-.44.35-.798.779-.798zm5.046 0c.43 0 .778.358.778.798 0 .44-.348.797-.778.797a.789.789 0 0 1-.779-.797c0-.44.35-.798.779-.798z"/>
        </svg>
      ),
    },
    {
      name: "微博",
      href: "#",
      icon: (props: any) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M10.098 20.639c-4.032.371-7.514-1.423-7.777-4.003-.263-2.58 2.792-4.97 6.824-5.341 4.032-.372 7.514 1.422 7.777 4.003.263 2.58-2.792 4.97-6.824 5.341zm9.329-5.435c-.345-.146-.583-.246-.402-.888.394-1.398.436-2.601.012-3.459-.794-1.604-2.975-1.516-5.476-.045 0 0-.787.473-.585-.387.385-1.679.326-3.081-.303-3.89C11.376 4.956 8.14 5.75 5.25 7.876c-2.16 1.587-3.413 3.67-3.413 5.599 0 3.293 4.225 5.297 8.353 5.297 5.417 0 9.021-3.143 9.021-5.637 0-1.51-1.271-2.367-2.784-3.031zM8.48 17.738c-1.584.155-2.95-.562-3.051-1.604-.1-1.042 1.116-2.026 2.7-2.181 1.585-.155 2.951.562 3.051 1.604.101 1.042-1.115 2.026-2.7 2.181zm1.634-4.23c-.435.106-.901-.08-1.042-.416-.14-.336.07-.708.505-.813.428-.107.894.079 1.034.414.141.337-.069.708-.497.815z"/>
        </svg>
      ),
    },
    {
      name: "小红书",
      href: "#",
      icon: (props: any) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.5 13.5h-2.79l.54-3h2.25l.5-3h-2.25l.375-2h-3l-.375 2h-2.25l-.5 3h2.25l-.54 3h-2.25l-.5 3h2.25l-.375 2h3l.375-2h2.25l.5-3z"/>
        </svg>
      ),
    },
    {
      name: "抖音",
      href: "#",
      icon: (props: any) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
        </svg>
      ),
    },
  ];

  const quickLinks = [
    { name: "关于我们", href: "/about" },
    { name: "瓷艺文化", href: "/culture" },
    { name: "定制服务", href: "/custom" },
    { name: "品质保证", href: "/quality" },
    { name: "配送说明", href: "/shipping" },
  ];

  const productCategories = [
    { name: "茶具系列", href: "category/茶具系列" },
    { name: "花瓶摆件", href: "/category/花瓶摆件" },
    { name: "餐具套餐", href: "/category/餐具套装" },
    { name: "文玩把件", href: "/category/文玩把件" },
    { name: "酒具系列", href: "/category/酒具系列" },
    { name: "古董臻品", href: "/category/古董臻品" },
  ];

  return (
    <footer className="bg-gradient-to-b from-stone-900 via-stone-800 to-stone-900 text-white">
      {/* 主要内容区域 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* 公司信息 */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="御鸿霖瓷器"
                width={60}
                height={60}
                className="mb-4"
              />
              <h3 className="text-2xl font-bold font-serif text-amber-400 mb-2">
                御鸿霖瓷器
              </h3>
              <p className="text-sm text-stone-400 tracking-wider">
                传承千年瓷艺之美
              </p>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed mb-6">
              专注于景德镇高品质瓷器的传承与创新，每一件作品都凝聚着匠人的心血与智慧，
              为您呈现中国陶瓷艺术的精髓。
            </p>
            
            {/* 社交媒体 */}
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

          {/* 产品分类 */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-400 font-serif">
              产品系列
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

          {/* 快速链接 */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-400 font-serif">
              快速链接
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

          {/* 联系我们 */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-400 font-serif">
              联系我们
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <Phone size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-stone-300">客服热线</p>
                  <p className="text-white font-medium">400-XXX-XXXX</p>
                  <p className="text-stone-400 text-xs mt-1">周一至周日 9:00-21:00</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Mail size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-stone-300">邮箱</p>
                  <p className="text-white font-medium">contact@yuhonglin.com</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <MapPin size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-stone-300">地址</p>
                  <p className="text-white font-medium">江西省景德镇市</p>
                  <p className="text-white font-medium">珠山区瓷都大道XXX号</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 装饰性分割线 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-stone-700"></div>
      </div>

      {/* 底部版权信息 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-sm text-stone-400">
              &copy; 2024 御鸿霖瓷器. 保留所有权利
            </p>
            <p className="text-xs text-stone-500 mt-1">
              景德镇陶瓷文化传承 · 中国工艺美术协会会员单位
            </p>
          </div>
          
          <ul className="flex flex-wrap justify-center space-x-6 text-sm">
            <li>
              <Link
                href="/terms"
                className="text-stone-400 hover:text-amber-400 transition duration-300"
              >
                服务条款
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="text-stone-400 hover:text-amber-400 transition duration-300"
              >
                隐私政策
              </Link>
            </li>
            <li>
              <Link
                href="/cookies"
                className="text-stone-400 hover:text-amber-400 transition duration-300"
              >
                Cookie政策
              </Link>
            </li>
            <li>
              <a
                href="https://beian.miit.gov.cn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-amber-400 transition duration-300"
              >
                ICP备案号
              </a>
            </li>
          </ul>
        </div>

        {/* 底部装饰 */}
        <div className="mt-8 text-center">
          <p className="text-stone-500 text-xs font-serif italic">
            "千年瓷韵 · 匠心传承 · 艺术生活"
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;