"use client";
import React, { useState } from "react";
import CategoryMenuBar from "../components/CategoryMenuBar";
import Image from "next/image";
import cartItem1 from "../../public/cart/cartItem1.png";
import cartItem2 from "../../public/cart/cartItem2.png";
import cartItem3 from "../../public/cart/cartItem3.png";
import cartItem4 from "../../public/cart/cartItem4.png";
import cartItem5 from "../../public/cart/cartItem5.png";
import Link from "next/link";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: any;
};

const cartItems: CartItem[] = [
  {
    id: 1,
    name: "iPhone 13 Pro Max",
    price: 799,
    quantity: 1,
    image: cartItem1,
  },
  {
    id: 2,
    name: "HP Laptop",
    price: 500,
    quantity: 2,
    image: cartItem2,
  },
  {
    id: 3,
    name: "Headphone",
    price: 250,
    quantity: 1,
    image: cartItem3,
  },
  {
    id: 4,
    name: "Gaming Laptop",
    price: 900,
    quantity: 2,
    image: cartItem4,
  },
  {
    id: 5,
    name: "Earbuds",
    price: 100,
    quantity: 1,
    image: cartItem5,
  },
];

export default function CartPage() {
  const [open, setOpen] = useState(true);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen font-poppins">
      <div className="border-b border-t border-primary-black/30">
        <div className="max-w-360 mx-auto">
          {/* category_menu */}
          <CategoryMenuBar open={open} setOpen={setOpen} />
        </div>
      </div>

      <main className="min-h-screen max-w-360 mx-auto">
        <section className="container mx-auto px-4 md:px-0 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Table */}
            <div className="lg:col-span-2">
              <table className="w-full text-sm">
                <thead className="">
                  <tr className="text-left">
                    <th className="p-4 font-semibold text-sm lg:text-2xl">
                      Product Details
                    </th>
                    <th className="font-semibold text-sm lg:text-2xl">
                      Quantity
                    </th>
                    <th className="font-semibold text-sm lg:text-2xl">Price</th>
                    <th className="font-semibold text-sm lg:text-2xl">Total</th>
                  </tr>
                </thead>

                <tbody className="">
                  {cartItems.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b first:border-t last:border-none"
                    >
                      <td className="p-4 flex items-center gap-3">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={50}
                          height={50}
                        />
                        <span>{item.name}</span>
                      </td>

                      <td>
                        <div className="flex items-center w-fit">
                          <button className="px-2">-</button>

                          <span className="px-3">{item.quantity}</span>
                          <button className="px-2">+</button>
                        </div>
                      </td>

                      <td>${item.price}</td>
                      <td>${item.price * item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-between pt-8">
                <button className="bg-primary text-white px-4 py-2 rounded">
                  <Link href={"/"}>Return to Shop</Link>
                </button>
                <button className="bg-primary text-white px-4 py-2 rounded">
                  <Link href={"/"}>Update Cart</Link>
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="border rounded p-6 h-fit mt-0 md:mt-14">
              <h3 className="font-medium text-xl mb-4">Total</h3>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <hr />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${subtotal}</span>
                </div>
              </div>

              <button className="w-full bg-primary text-white py-3 mt-6 rounded">
                <Link href={"/checkout"}>Process to checkout</Link>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
