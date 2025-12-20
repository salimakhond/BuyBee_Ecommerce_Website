"use client";
import React, { useState } from "react";
import CategoryMenuBar from "../components/CategoryMenuBar";
import Image from "next/image";

export default function ProductDetailsPage() {
  const [open, setOpen] = useState(true);

  const products = [
    {
      id: 1,
      img: "/selling/selling1.png",
      name: "ASUS FHD Gaming Laptop",
      price: 960,
      prev_price: 1160,
    },
    {
      id: 2,
      img: "/selling/selling2.png",
      name: "RGB liquid CPU Cooler",
      price: 1160,
      prev_price: null,
    },
    {
      id: 3,
      img: "/selling/selling3.png",
      name: "GP11 Shooter USB Gamepad",
      price: 550,
      prev_price: null,
    },
    {
      id: 4,
      img: "/selling/selling4.png",
      name: "Quilted Satin Jacket",
      price: 750,
      prev_price: null,
    },
  ];

  return (
    <div className="min-h-screen font-poppins">
      <div className="border-b border-t border-primary-black/30">
        <div className="max-w-360 mx-auto">
          {/* category_menu */}
          <CategoryMenuBar open={open} setOpen={setOpen} />
        </div>
      </div>

      <main className="min-h-screen flex items-center justify-center">
        <section className="container mx-auto px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Image Gallery */}
            <div>
              {/* Main Image */}
              <div className="border rounded-xl p-4">
                <Image
                  src={products[0].img}
                  alt={"/"}
                  width={600}
                  height={400}
                  priority
                  className="rounded-lg object-contain"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 mt-4">
                {products.map((product) => (
                  <button
                    key={product.id}
                    className="border rounded-lg p-2 hover:border-black"
                  >
                    <Image
                      src={product.img}
                      alt={"/"}
                      width={90}
                      height={60}
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-semibold">
                Apple MacBook Air (Early 2025)
              </h1>

              <p className="text-gray-500 mt-2">
                Apple M3 Chip · 13.6-inch Liquid Retina
              </p>

              <p className="text-3xl font-bold text-green-600 mt-4">$849.00</p>

              <ul className="mt-6 space-y-2 text-sm text-gray-600">
                <li>• Apple M3 (8-core CPU)</li>
                <li>• 8GB Unified Memory</li>
                <li>• 256GB SSD Storage</li>
                <li>• macOS Sonoma</li>
              </ul>

              <div className="flex gap-4 mt-8">
                <button className="bg-black text-white px-6 py-3 rounded-lg">
                  Buy Now
                </button>
                <button className="border px-6 py-3 rounded-lg">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
