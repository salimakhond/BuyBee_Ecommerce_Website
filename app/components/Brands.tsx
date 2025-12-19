"use client";
import { SwiperSlide, Swiper } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import brands1 from "../../public/brands/brands1.png";
import brands2 from "../../public/brands/brands2.png";
import brands3 from "../../public/brands/brands3.png";

export default function Brands() {
  const categories = [
    {
      title: "10% Off On Hp series",
      img: brands1,
      color: "text-[#F5D51D]",
    },
    {
      title: "10% Off On Apple Mackbook series",
      img: brands2,
      color: "text-[#DA1919]",
    },
    {
      title: "10% Off On Iphone series",
      img: brands3,
      color: "text-[#000000]",
    },
    {
      title: "10% Off On Hp seriess",
      img: brands1,
      color: "text-[#F5D51D]",
    },
  ];
  return (
    <section className="container mx-auto px-4 md:px-8 lg:px-25">
      <div className="flex items-center justify-between mb-10 md:mb-20">
        <div>
          <h2 className="relative text-xl md:text-4xl font-semibold text-black border-b-4 md:border-b-10 border-primary pb-4">
            Top Electronic <span className="text-primary">Brands</span>
          </h2>
        </div>
        {/* Swiper buttons */}
        <div className="flex gap-2">
          <button className="swiper-prev bg-[#F5F5F5] w-12 h-12 rounded-full flex items-center justify-center">
            <GoArrowLeft size={20} />
          </button>
          <button className="swiper-next bg-[#F5F5F5] w-12 h-12 rounded-full flex items-center justify-center">
            <GoArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* Slider */}
      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: ".swiper-prev",
          nextEl: ".swiper-next",
        }}
        slidesPerView={6}
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="border-b border-black/30 pb-10! md:pb-14! mb-10! md:mb-14!"
      >
        {categories.map((item) => (
          <SwiperSlide key={item.title}>
            <div
              className={`relative h-64 w-full rounded-[4px] border border-black/5 flex flex-col items-center justify-center gap-4 cursor-pointer`}
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <p
                className={`text-2xl font-bold ${item.color} absolute left-4 w-5/12 top-15 z-10`}
              >
                {item.title}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
