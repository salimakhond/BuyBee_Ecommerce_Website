"use client";
import React, { useState } from "react";
import CategoryMenuBar from "../components/CategoryMenuBar";
import Image from "next/image";
import laptop from "../../public/laptop.png";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { FiTruck } from "react-icons/fi";
import { AiOutlineHeart } from "react-icons/ai";

export default function ProductDetailsPage() {
  const [open, setOpen] = useState(true);
  const [qty, setQty] = useState(2);
  const [color, setColor] = useState("black");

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

      <main className="min-h-screen max-w-360 mx-auto">
        <section className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="flex justify-center bg-[#FFFAFA]">
              <Image
                src={laptop}
                alt="Apple MacBook Air"
                width={520}
                height={450}
                className="object-contain"
                priority
              />
            </div>

            <div>
              <h1 className="text-2xl font-semibold mb-4">
                Apple MacBook Air Early (2025)
              </h1>

              <div className="flex items-center gap-3 mb-4">
                <Rating value={4} readOnly style={{ maxWidth: 120 }} />
                <span className="font-normal text-sm text-[#000000]/50 border-r border-black/50 pr-2">
                  (150 Reviews)
                </span>
                <span className="text-[#00FF66] font-normal text-sm">
                  In Stock
                </span>
              </div>

              <p className="text-2xl font-normal text-black mb-6">$849.00</p>

              <p className="text-black font-normal text-sm mb-4 pb-6 border-b border-black/50">
                Apple MacBook Air (Early 2025) Apple M3 13.6" Midnight Laptop
                Price.
              </p>

              <p className="mb-4 font-normal text-xl">
                <span className=" text-black">Brand:</span>{" "}
                <span className="text-[#6E6E6E]">Apple</span>
              </p>

              <div className="mb-6">
                <h3 className="font-normal text-xl mb-3">Key Specifications</h3>
                <ul className="list-disc font-normal pl-5 space-y-2 text-[#6E6E6E] text-sm">
                  <li>Apple M3 chip with 8-core CPU and 8-core GPU</li>
                  <li>13.6-inch Liquid Retina display with True Tone</li>
                  <li>8GB unified memory</li>
                  <li>256GB SSD storage</li>
                  <li>Color: Midnight</li>
                  <li>macOS Sonoma</li>
                  <li>
                    Other Features: Fanless design for silent operation, Touch
                    ID, Magic Keyboard, and up to 18 hours of battery life.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* ---------------- */}
          <div className="space-y-6 mt-6">
            <div className="flex items-center gap-30 flex-wrap">
              <div className="flex items-center gap-3">
                <span className="text-xl font-medium text-black">Quantity</span>
                <div className="flex border rounded overflow-hidden">
                  <button
                    onClick={() => qty > 1 && setQty(qty - 1)}
                    className="px-3 py-1 border-r"
                  >
                    −
                  </button>
                  <span className="px-4 py-1">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-3 py-1 bg-primary text-white"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Colours */}
              <div className="flex items-center gap-3">
                <span className="text-xl font-medium text-black">Colours:</span>

                {/* Purple (outline style) */}
                <button
                  onClick={() => setColor("purple")}
                  className={`w-5 h-5 rounded-full flex items-center justify-center border 
            ${color === "purple" ? "border-purple-600" : "border-gray-300"}`}
                >
                  <span className="w-3 h-3 rounded-full bg-purple-600"></span>
                </button>

                {/* Black */}
                <button
                  onClick={() => setColor("black")}
                  className={`w-5 h-5 rounded-full bg-black border 
            ${color === "black" ? "border-black" : "border-gray-300"}`}
                />
              </div>

              {/* Delivery */}
              <div className="flex items-start gap-3">
                <FiTruck className="text-xl mt-1" />
                <div>
                  <p className="text-base font-medium text-black">
                    Free Delivery
                  </p>
                  <p className="text-xs text-black/50 underline cursor-pointer">
                    Enter your postal code for Delivery Availability
                  </p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4">
              <button className="bg-primary text-white px-10 py-3 rounded hover:bg-blue-700">
                Buy Now
              </button>
              <button className="border px-10 py-3 rounded hover:bg-gray-100">
                Add To Cart
              </button>
              <button className="border p-3 rounded hover:bg-gray-100">
                <AiOutlineHeart className="text-xl" />
              </button>
            </div>
          </div>

          {/* ----------------- */}
        </section>

        {/* rating */}
        <section className="mt-14 border-t pt-8">
          {/* Header */}
          <div className="bg-[#C2FFFA] px-4 py-2 text-sm font-medium">
            Ratings & Reviews of Apple MacBook
          </div>

          {/* Rating Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8">
            {/* Left */}
            <div>
              <h2 className="text-3xl font-semibold">4.5/5</h2>
              <Rating value={4.5} readOnly style={{ maxWidth: 120 }} />
            </div>

            {/* Right Bars */}
            <div className="md:col-span-2 space-y-3">
              {[92, 29, 18, 8, 4].map((count, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Rating value={5 - i} readOnly style={{ maxWidth: 90 }} />
                  <div className="w-full bg-gray-200 h-2 rounded">
                    <div
                      className="bg-[#F5C90A] h-2 rounded"
                      style={{ width: `${count}%` }}
                    />
                  </div>
                  <span className="text-sm w-8 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews Header */}
          <div className="flex items-center justify-between border-t border-b py-3">
            <h3 className="font-semibold">Product Reviews</h3>
            <button className="flex items-center gap-2 text-sm border px-3 py-1 rounded">
              Filter: All Stars
            </button>
          </div>

          {/* Reviews */}
          <div className="space-y-6 py-6">
            {/* Review 1 */}
            <div>
              <Rating value={5} readOnly style={{ maxWidth: 100 }} />
              <div className="flex justify-between items-center">
                <p className="font-medium">
                  Jennifer Jr <span className="text-green-500">✔</span>
                </p>
                <span className="text-sm text-gray-500">6.10.2025</span>
              </div>
              <p className="text-sm text-gray-600">Best Quality Product!</p>
            </div>

            {/* Review 2 */}
            <div>
              <Rating value={4.5} readOnly style={{ maxWidth: 100 }} />
              <div className="flex justify-between items-center">
                <p className="font-medium">
                  Anna Lina <span className="text-green-500">✔</span>
                </p>
                <span className="text-sm text-gray-500">10.8.2025</span>
              </div>
              <p className="text-sm text-gray-600">Worth It!</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
