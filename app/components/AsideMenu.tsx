import React from "react";
import { FaAngleRight } from "react-icons/fa";

export default function AsideMenu() {
  const categories = [
    "Woman’s Fashion",
    "Men’s Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby’s & Toys",
    "Groceries & Pets",
    "Health & Beauty",
  ];
  return (
    <ul className="bg-white font-poppins">
      {categories.map((item, index) => (
        <li
          key={item}
          className="text-base font-normal text-black flex justify-between items-center px-4 py-4 hover:bg-gray-100 cursor-pointer"
        >
          {item}
          {index < 2 && <FaAngleRight size={12} />}
        </li>
      ))}
    </ul>
  );
}
