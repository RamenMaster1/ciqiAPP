"use client";

import React from "react";

const AboutPage = () => {
  return (
    <div className="bg-gradient-to-b from-stone-900 via-stone-800 to-stone-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-center text-amber-400 mb-8">
          About Us
        </h1>
        <p className="text-lg text-stone-300 leading-relaxed mb-6">
          Welcome to Yuhonglin Porcelain! We are dedicated to inheriting and
          innovating high-quality porcelain from Jingdezhen. Every piece embodies
          the craftsman's effort and wisdom, presenting the essence of Chinese
          ceramic art.
        </p>
        <p className="text-lg text-stone-300 leading-relaxed mb-6">
          Our mission is to bring the charm of millennia-old porcelain into
          modern life, providing every customer with a unique artistic experience.
          Whether it's tea ware, vases, dinnerware, or collectibles, each product
          is meticulously designed and crafted.
        </p>
        <h2 className="text-2xl font-bold text-amber-400 mt-8 mb-4">
          Our Values
        </h2>
        <ul className="list-disc list-inside text-stone-300 space-y-2">
          <li>
            Heritage & Innovation: Combining traditional craftsmanship with modern
            design.
          </li>
          <li>Quality First: Every product undergoes strict quality inspection.</li>
          <li>
            Customer Focus: Providing the best service and experience for our
            customers.
          </li>
        </ul>
        <h2 className="text-2xl font-bold text-amber-400 mt-8 mb-4">
          Contact Us
        </h2>
        <p className="text-lg text-stone-300 leading-relaxed">
          If you have any questions or suggestions, please feel free to contact
          us:
        </p>
        <ul className="mt-4 space-y-2 text-stone-300">
          <li>Phone: 400-XXX-XXXX</li>
          <li>Email: contact@yuhonglin.com</li>
          <li>
            Address: No. XXX, Porcelain Avenue, Jingdezhen City, Jiangxi Province
          </li>
        </ul>
      </div>
      <div className="border-t border-stone-700 mt-8"></div>
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <p className="text-sm text-stone-400">
          &copy; 2024 Yuhonglin Porcelain. All rights reserved.
        </p>
        <p className="text-xs text-stone-500 mt-1">
          Jingdezhen Ceramic Culture Inheritance · Member of China Arts and
          Crafts Association
        </p>
      </footer>
    </div>
  );
};

export default AboutPage;