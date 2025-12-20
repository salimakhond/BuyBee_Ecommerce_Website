"use client";
import React, { useState } from "react";
import CategoryMenuBar from "../components/CategoryMenuBar";
import { FaGoogle } from "react-icons/fa";
import Link from "next/link";

export default function SignInPage() {
  const [open, setOpen] = useState(true);

  return (
    <div className="min-h-screen font-poppins">
      <div className="border-b border-t border-primary-black/30">
        <div className="max-w-360 mx-auto">
          {/* category_menu */}
          <CategoryMenuBar open={open} setOpen={setOpen} />
        </div>
      </div>
      <main className="min-h-screen flex items-center justify-center">
        <section className="w-full max-w-212.5 px-4 md:px-8 lg:px-0 mt-14 mb-14 md:mb-30">
          <div className="bg-primary/5 p-10 rounded-[15px] px-10 md:px-20 py-10">
            <div className="text-left mb-6 md:mb-12">
              <h2 className="font-medium text-2xl md:text-4xl text-black mb-2 md:mb-6">
                Log In
              </h2>
              <p className="font-normal text-base text-black">
                Enter your details below
              </p>
            </div>

            {/* form */}
            <form className="space-y-6">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-[#DAEAEE] font-normal text-base mb-8 px-4 py-4 rounded outline-none focus:border-black"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-[#DAEAEE] font-normal text-base mb-8 px-4 py-4 rounded outline-none focus:border-black"
              />
              <div className="text-right text-sm font-normal text-primary">
                <Link href="/signin">Forgot password?</Link>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-4 rounded text-base font-normal"
              >
                Log In
              </button>
            </form>

            <p className="text-center text-base font-normal text-black/70 mt-8">
              Don’t have an account?{" "}
              <Link href="/signup" className="ml-2 font-medium underline">
                Get started
              </Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
