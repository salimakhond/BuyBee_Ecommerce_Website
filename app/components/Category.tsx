"use client";
import { SwiperSlide, Swiper } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import phone from "../../public/icons/Category-CellPhone.png";
import computers from "../../public/icons/Category-Computer.png";
import smartWatch from "../../public/icons/Category-SmartWatch.png";
import camera from "../../public/icons/Category-Camera.png";
import headPhones from "../../public/icons/Category-Headphone.png";
import gaming from "../../public/icons/Category-Gamepad.png";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";

export default function Category() {
  const categories = [
    {
      name: "Phones",
      icon: phone,
      bg: "bg-cyan-200",
    },
    {
      name: "Computers",
      icon: computers,
      bg: "bg-yellow-400",
    },
    {
      name: "SmartWatch",
      icon: smartWatch,
      bg: "bg-green-200",
    },
    {
      name: "Camera",
      icon: camera,
      bg: "bg-blue-300",
    },
    {
      name: "HeadPhones",
      icon: headPhones,
      bg: "bg-orange-300",
    },
    {
      name: "Gaming",
      icon: gaming,
      bg: "bg-pink-300",
    },
    {
      name: "Phone",
      icon: phone,
      bg: "bg-cyan-200",
    },
    {
      name: "Phoness",
      icon: phone,
      bg: "bg-cyan-200",
    },
  ];

  return (
    <section className="container mx-auto px-4 md:px-8 lg:px-25 mt-14 md:mt-30">
      <div className="flex items-center justify-between mb-10 md:mb-20">
        <div>
          <h2 className="relative text-xl md:text-4xl font-semibold text-black border-b-4 md:border-b-10 border-primary pb-4">
            Shop From <span className="text-primary">Top Category</span>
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
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 6 },
        }}
        className="border-b border-black/30 pb-10! md:pb-14! mb-10! md:mb-14!"
      >
        {categories.map((item) => (
          <SwiperSlide key={item.name}>
            <div
              className={`h-36 rounded-[4px] border border-black/5 flex flex-col items-center justify-center gap-4 cursor-pointer ${item.bg}`}
            >
              <Image src={item.icon} alt={item.name} width={56} height={56} />
              <p className="text-sm font-medium">{item.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
