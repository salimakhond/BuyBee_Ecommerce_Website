"use client";
import products from "../../public/data/products.json";
import Image from "next/image";
import { useState } from "react";
import SortByButton from "./buttons/SortByButton";

export default function Products() {
  const [visibleCount, setVisibleCount] = useState(8);

  const handleViewAll = () => {
    setVisibleCount(products.length);
  };
  return (
    <section className="container mx-auto px-4 md:px-8 lg:px-25">
      <div className="flex items-center justify-between mb-10 md:mb-20">
        <div>
          <h2 className="relative text-xl md:text-4xl font-semibold text-black border-b-4 md:border-b-10 border-primary pb-4">
            Explore Our <span className="text-primary">Products</span>
          </h2>
        </div>
        <div className="">
          <SortByButton />
        </div>
      </div>
      {/* product */}
      <div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, visibleCount).map((product) => (
            <div key={product.id} className="border p-2 rounded relative">
              <Image
                src={product.img}
                alt={product.name}
                width={300}
                height={300}
                className="object-cover rounded"
              />
              {product.status && (
                <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 text-xs rounded">
                  {product.status.toUpperCase()}
                </span>
              )}
              <h3 className="mt-2 font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-500">
                ${product.price.toFixed(2)}{" "}
                {product.off && (
                  <span className="line-through text-gray-400">
                    ${product.prev_price.toFixed(2)}
                  </span>
                )}
              </p>
              <p className="text-yellow-500">{product.rating} ★</p>
            </div>
          ))}
        </div>

        {visibleCount < products.length && (
          <div className="flex justify-center mt-4">
            <button
              onClick={handleViewAll}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              View All
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
