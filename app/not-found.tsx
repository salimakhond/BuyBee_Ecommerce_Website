"use client";
import React, { useState } from "react";
import CategoryMenuBar from "./components/CategoryMenuBar";
import Link from "next/link";

export default function NotFound() {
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
        <section className="flex flex-col items-center justify-center px-4">
          <h1 className="text-6xl sm:text-8xl font-bold text-red-500 mb-4">
            404
          </h1>
          <p className="text-lg sm:text-2xl text-black/70 text-center mb-6">
            Oops! The page you are looking for does not exist.
          </p>
          <Link
            href="/"
            className="bg-primary text-white px-6 md:px-12 py-3 md:py-4 rounded font-medium text-base mt-10 md:mt-14 cursor-pointer"
          >
            Go Back Home
          </Link>
        </section>
      </main>
    </div>
  );
}
