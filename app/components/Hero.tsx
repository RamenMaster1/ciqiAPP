"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "next-view-transitions";

// Porcelain image array - replace with your image paths
const images = [
  {
    url: "/images/hero/qinghua-1.jpg",
    title: "Blue and White Porcelain · Timeless Classic",
    subtitle: "Underglaze painting, never fades for a thousand years",
    description: "Blue and white porcelain, carrying Chinese culture, tells the story of Eastern aesthetics with its unique blue and white tone."
  },
  {
    url: "/images/hero/fencai-1.jpg",
    title: "Famille Rose Porcelain · Imperial Court Use",
    subtitle: "Soft colors, delicate patterns",
    description: "Porcelain used by the Qing Imperial Court, perfectly integrating traditional Chinese painting art into ceramics."
  },
  {
    url: "/images/hero/chaju-1.jpg",
    title: "Tea Ware Collection · Elegant Tea Sets",
    subtitle: "A single tea set famous for tea, with a full room of tea fragrance for guests",
    description: "Exquisite tea sets that turn every tea tasting into an artistic experience."
  },
  {
    url: "/images/hero/huaping-1.jpg",
    title: "Vases & Ornaments · Elegant Decor",
    subtitle: "Ingenious craftsmanship, beautiful works of nature",
    description: "Combining art and life perfectly, adding a cultural atmosphere to your space."
  },
  {
    url: "/images/hero/gudong-1.jpg",
    title: "Antiques · Treasured Heritage",
    subtitle: "Historical treasures, cultural inheritance",
    description: "Each antique porcelain piece carries profound historical heritage and cultural value."
  },
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const intervalId = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(intervalId);
  }, [isPaused]);

  const goToSlide = (slideIndex: number) => {
    setIndex(slideIndex);
  };

  return (
    <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 mt-6 mb-12">
      <div className="grid lg:grid-cols-7 lg:gap-x-12 xl:gap-x-16 lg:items-center">
        {/* Left side text content */}
        <motion.div
          className="lg:col-span-3 mb-8 lg:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium tracking-wider">
              Yuhonglin Porcelain
            </span>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="block text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-serif leading-tight">
                {images[index].title.split('·')[0]}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-amber-500">
                  {images[index].title.split('·')[1]}
                </span>
              </h1>
              
              <p className="mt-4 text-xl sm:text-2xl text-amber-700 font-medium font-serif">
                {images[index].subtitle}
              </p>
              
              <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
                {images[index].description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Browse Products
              </motion.button>
            </Link>
            <Link href="/culture">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-amber-700 font-semibold rounded-lg border-2 border-amber-600 hover:bg-amber-50 transition-all duration-300"
              >
                Porcelain Culture
              </motion.button>
            </Link>
          </div>

          {/* Carousel indicators */}
          <div className="mt-10 flex items-center space-x-3">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`transition-all duration-300 ${
                  idx === index
                    ? "w-12 h-2 bg-amber-600"
                    : "w-2 h-2 bg-gray-300 hover:bg-amber-400"
                } rounded-full`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Right side image carousel */}
        <div 
          className="lg:col-span-4 relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] rounded-2xl overflow-hidden shadow-2xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0"
            >
              <Image
                className="rounded-2xl object-cover"
                src={images[index].url}
                alt={images[index].title}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              />
              
              {/* Decorative border */}
              <div className="absolute inset-0 rounded-2xl border-4 border-white/20"></div>
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            onClick={() => setIndex((index - 1 + images.length) % images.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg z-10"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setIndex((index + 1) % images.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg z-10"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Bottom title */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white text-lg font-medium"
            >
              {images[index].subtitle}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Decorative Chinese pattern */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
