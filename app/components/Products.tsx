"use client";
import products from "../../public/data/products.json";
import Image from "next/image";
import { useState } from "react";
import SortByButton from "./buttons/SortByButton";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import Link from "next/link";
import { IoCartOutline } from "react-icons/io5";

export default function Products() {
  const [visibleCount, setVisibleCount] = useState(8);

  const handleViewAll = () => {
    setVisibleCount(products.length);
  };
  return (
    <section className="container mx-auto px-4 md:px-8 lg:px-25 font-poppins mb-10 md:mb-14 lg:mb-25">
      <div className="flex items-center justify-between mb-10 md:mb-20">
        <div>
          <h2 className="relative text-lg md:text-4xl font-semibold text-black border-b-4 md:border-b-10 border-primary pb-4">
            Explore Our <span className="text-primary">Products</span>
          </h2>
        </div>
        <div className="">
          <SortByButton />
        </div>
      </div>
      {/* product */}
      <div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 md:gap-x-8 md:gap-y-15">
          {products.slice(0, visibleCount).map((product) => (
            <div key={product.id} className=" relative">
              {/* Image wrapper */}
              <div className="relative ">
                <div className="flex items-center justify-center rounded-t bg-[#F5F5F5] px-10 py-5">
                  <Image
                    src={product.img}
                    alt={product.name}
                    width={158}
                    height={166}
                    className="object-cover"
                  />
                </div>

                {/* OFF badge */}
                {product.off && (
                  <span className="absolute top-3 left-3 px-3 py-2 bg-[#DB4444] text-white text-xs font-normal rounded">
                    -{product.off}%
                  </span>
                )}

                {/* NEW badge */}
                {product.status === "new" && (
                  <span className="absolute top-3 left-3 px-3 py-2 bg-[#00FF66] text-white text-xs font-normal rounded">
                    NEW
                  </span>
                )}
                <button className="bg-primary text-white py-3 w-full rounded-b font-normal text-sm flex justify-center items-center gap-2">
                  <IoCartOutline size={20} />
                  <Link href={"/"}>Add To Cart</Link>
                </button>
              </div>

              <div className="mt-4">
                <h3 className="mt-4 font-medium text-base mb-2 text-black">
                  {product.name}
                </h3>

                <p className="font-medium text-base text-[#DB4444] mb-2">
                  ${product.price.toFixed(2)}{" "}
                  {product.off && (
                    <span className="line-through text-[#000000]/50 ml-1">
                      ${product.prev_price.toFixed(2)}
                    </span>
                  )}
                </p>

                <div className="font-semibold text-sm text-[#FFAD33] flex items-center gap-2">
                  <Rating
                    value={product.rating}
                    readOnly
                    style={{ maxWidth: 120 }}
                  />{" "}
                  <p className="text-[#000000]/50 font-semibold text-sm">
                    ({product.rating})
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < products.length && (
          <div className="flex justify-center mt-4">
            <button
              onClick={handleViewAll}
              className="bg-primary text-white px-6 md:px-12 py-3 md:py-4 rounded font-medium text-base mt-10 md:mt-14 cursor-pointer"
            >
              View All
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
