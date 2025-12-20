"use client";
import { useState } from "react";
import AsideMenu from "./components/AsideMenu";
import CategoryMenuBar from "./components/CategoryMenuBar";
import Hero from "./components/Hero";
import Category from "./components/Category";
import Brands from "./components/Brands";
import BestProducts from "./components/BestProducts";
import Products from "./components/Products";
import NewArrival from "./components/NewArrival";

export default function Home() {
  const [open, setOpen] = useState(true);

  return (
    <div className="min-h-screen">
      <div className="border-b border-t border-primary-black/30">
        <div className="max-w-360 mx-auto">
          {/* category_menu */}
          <CategoryMenuBar open={open} setOpen={setOpen} />
        </div>
      </div>

      <main className="max-w-360 mx-auto">
        <section className="container mx-auto grid grid-cols-12">
          {/* aside */}
          {open && (
            <aside className="hidden md:block  md:col-span-3 lg:col-span-2">
              <AsideMenu />
            </aside>
          )}

          {/* hero_area */}
          <div
            className={`col-span-12 md:col-span-9 lg:col-span-10 -z-10 ${
              !open && "col-span-12!"
            }`}
          >
            <Hero />
          </div>
        </section>

        {/* topCategory_area */}
        <Category />

        {/* topBrands_area */}
        <Brands />

        {/* best_products_area */}
        <BestProducts />

        {/* new_arrival_products_area  */}
        <NewArrival />

        {/* all_products_area */}
        <Products />
      </main>
    </div>
  );
}
