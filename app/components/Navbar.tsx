"use client";
import Link from "next/link";
import { useState } from "react";
import { CiSearch, CiTwitter } from "react-icons/ci";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { HiMenuAlt2 } from "react-icons/hi";
import { IoCartOutline } from "react-icons/io5";
import { LuUser } from "react-icons/lu";
import { MdFavoriteBorder } from "react-icons/md";
import { RiLinkedinLine } from "react-icons/ri";
import { RxHamburgerMenu } from "react-icons/rx";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="text-secondary relative">
      {/* top-header */}
      <div className=" bg-primary ">
        <div className="max-w-360 mx-auto hidden md:flex justify-between items-center font-poppins py-4.5 px-8 lg:px-0">
          <div className="font-normal text-base">
            <Link href="mailto:support@buybee.com">
              ✉️ Email: support@ buybee.com
            </Link>
          </div>

          <div className="flex space-x-3">
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF size={20} />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <CiTwitter size={20} />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram size={20} />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <RiLinkedinLine size={20} />
            </Link>
          </div>
        </div>
      </div>
      {/* middle-header */}
      <div className="max-w-360 mx-auto">
        <div className="flex items-center bg-white justify-between py-6 px-8 lg:px-0">
          <div>
            <h2 className="text-2xl font-bold font bg-secondary text-primary">
              <Link href={"/"}>BuyBee</Link>
            </h2>
          </div>

          <div className="flex justify-center items-center space-x-5">
            <div className="relative w-10 md:w-60 lg:w-208.5 hidden md:block">
              <input
                type="text"
                className="w-full h-10 py-2 pr-12 px-4 bg-[#F0F8FF] text-[#000000] text-[12px] font-normal rounded-[6px] border-none focus:ring-0 focus:outline-none z-10"
                placeholder="Search Items here........"
              />
              <CiSearch
                className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-black"
                size={20}
              />
            </div>
            <div className="text-primary-black md:flex justify-center gap-2 hidden">
              <LuUser size={20} />
              <Link className="text-[12px] font-normal" href={"/signin"}>
                Sign Up/Sign In
              </Link>
            </div>
            <div className="text-primary-black md:flex justify-center gap-2 hidden">
              <IoCartOutline size={20} />
              <a className="text-[12px] font-normal" href="">
                Cart
              </a>
            </div>
            <div className="text-primary-black hidden mr-0 md:block">
              <MdFavoriteBorder size={20} />
            </div>
            <button
              className="md:hidden text-primary-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <RxHamburgerMenu size={24} />
            </button>
          </div>

          {/* mobile nav */}
          <div
            className={`md:hidden absolute -top-10 left-0 w-full bg-white shadow-md transition-transform duration-300 ${
              mobileMenuOpen ? "translate-y-0 top-20" : "-translate-y-full"
            }`}
          >
            <nav className="flex flex-col p-4 space-y-3">
              <Link href="/" className="text-primary font-medium">
                Home
              </Link>
              <Link href="/product" className="text-primary font-medium">
                Product Details
              </Link>
              <Link href="/offers" className="text-[#CD37AC] font-medium">
                Hot Offers
              </Link>
              <Link href="/combo" className="text-[#CD37AC] font-medium">
                Combo
              </Link>
              <Link href="/clearance" className="text-[#CD37AC] font-medium">
                Clearance
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
