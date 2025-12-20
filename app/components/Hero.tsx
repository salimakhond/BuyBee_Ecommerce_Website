"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import slide1 from "../../public/banner1.png";
import Image from "next/image";

export default function Hero() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 3000 }}
      pagination={{ clickable: true }}
      className="h-121.25 rounded-md overflow-hidden font-inter -z-10"
    >
      {/* slide-1 */}
      <SwiperSlide>
        <div className="relative h-full w-full">
          <Image
            src={slide1}
            alt="slide-1"
            fill
            className="object-cover"
            priority
          />

          <div className="absolute inset-0 w-full md:w-122.5 flex items-center pl-0 md:pl-30">
            <div className="">
              <h2 className="text-second-pink text-[48px] font-semibold leading-15 text-center">
                Up to 15% off Voucher
              </h2>
              <div className="text-center">
                <p className="text-white text-[32px] font-semibold leading-15 mt-5">
                  On all types of products
                </p>
                <button className="mt-10 font-semibold bg-secondary-blue text-base text-white px-6 py-2.5 rounded-full">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* slide-2 */}
      <SwiperSlide>
        <div className="relative h-full w-full">
          <Image
            src={slide1}
            alt="slide-2"
            fill
            className="object-cover"
            priority
          />

          <div className="absolute inset-0 w-full md:w-122.5 flex items-center pl-0 md:pl-30">
            <div className="">
              <h2 className="text-second-pink text-[48px] font-semibold leading-15 text-center">
                Up to 15% off Voucher
              </h2>
              <div className="text-center">
                <p className="text-white text-[32px] font-semibold leading-15 mt-5">
                  On all types of products
                </p>
                <button className="mt-10 font-semibold bg-secondary-blue text-base text-white px-6 py-2.5 rounded-full">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* slide-3 */}
      <SwiperSlide>
        <div className="relative h-full w-full">
          <Image
            src={slide1}
            alt="slide-3"
            fill
            className="object-cover"
            priority
          />

          <div className="absolute inset-0 w-full md:w-122.5 flex items-center pl-0 md:pl-30">
            <div className="">
              <h2 className="text-second-pink text-[48px] font-semibold leading-15 text-center">
                Up to 15% off Voucher
              </h2>
              <div className="text-center">
                <p className="text-white text-[32px] font-semibold leading-15 mt-5">
                  On all types of products
                </p>
                <button className="mt-10 font-semibold bg-secondary-blue text-base text-white px-6 py-2.5 rounded-full">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* slide-4 */}
      <SwiperSlide>
        <div className="relative h-full w-full">
          <Image
            src={slide1}
            alt="slide-4"
            fill
            className="object-cover"
            priority
          />

          <div className="absolute inset-0 w-full md:w-122.5 flex items-center pl-0 md:pl-30">
            <div className="">
              <h2 className="text-second-pink text-[48px] font-semibold leading-15 text-center">
                Up to 15% off Voucher
              </h2>
              <div className="text-center">
                <p className="text-white text-[32px] font-semibold leading-15 mt-5">
                  On all types of products
                </p>
                <button className="mt-10 font-semibold bg-secondary-blue text-base text-white px-6 py-2.5 rounded-full">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* slide-5 */}
      <SwiperSlide>
        <div className="relative h-full w-full">
          <Image
            src={slide1}
            alt="slide-5"
            fill
            className="object-cover"
            priority
          />

          <div className="absolute inset-0 w-full md:w-122.5 flex items-center pl-0 md:pl-30">
            <div className="">
              <h2 className="text-second-pink text-[48px] font-semibold leading-15 text-center">
                Up to 15% off Voucher
              </h2>
              <div className="text-center">
                <p className="text-white text-[32px] font-semibold leading-15 mt-5">
                  On all types of products
                </p>
                <button className="mt-10 font-semibold bg-secondary-blue text-base text-white px-6 py-2.5 rounded-full">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
