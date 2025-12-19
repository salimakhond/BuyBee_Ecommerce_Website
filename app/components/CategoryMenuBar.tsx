import Link from "next/link";
import React from "react";
import { RxHamburgerMenu } from "react-icons/rx";

export default function CategoryMenuBar({ open, setOpen }: any) {
  return (
    <nav className="font-poppins hidden md:block">
      <div className="container mx-auto grid grid-cols-12 items-center">
        {/* category_menuButton */}
        <button
          onClick={() => setOpen(!open)}
          className="col-span-3 lg:col-span-2 bg-primary text-white py-3 flex items-center justify-center gap-5"
        >
          <span className="text-secondary font-normal text-[14px]">
            All Categories
          </span>
          <RxHamburgerMenu size={20} />
        </button>

        {/* nav */}
        <nav className="col-span-9 lg:col-span-10 flex gap-8 py-2.5 justify-center text-sm border-t border-b border-primary-black/30">
          <Link className="text-primary font-medium text-base" href="/">
            Home
          </Link>
          <Link className="text-primary font-medium text-base" href="/contact">
            Contact
          </Link>
          <Link className="text-primary font-medium text-base" href="/products">
            Products
          </Link>
          <Link
            className="text-primary-pink font-medium text-base"
            href="/offers"
          >
            Hot Offers
          </Link>
          <Link
            className="text-primary-pink font-medium text-base"
            href="/combo"
          >
            Combo
          </Link>
          <Link
            className="text-primary-pink font-medium text-base"
            href="/clearance"
          >
            Clearance
          </Link>
        </nav>
      </div>
    </nav>
  );
}
