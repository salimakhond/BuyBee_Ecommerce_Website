"use client";
import React, { useState } from "react";
import CategoryMenuBar from "../components/CategoryMenuBar";
import Image from "next/image";
import visa from "../../public/visa.png";
import Link from "next/link";
import checkoutItem1 from "../../public/cart/cartItem1.png";
import checkoutItem2 from "../../public/cart/cartItem2.png";

export default function CheckoutPage() {
  const [open, setOpen] = useState(true);

  return (
    <div className="min-h-screen font-poppins">
      <div className="border-b border-t border-primary-black/30">
        <div className="max-w-360 mx-auto">
          {/* category_menu */}
          <CategoryMenuBar open={open} setOpen={setOpen} />
        </div>
      </div>

      <main className="min-h-screen max-w-360 mx-auto font-poppins">
        <section className="container mx-auto px-4 md:px-0 mb-14 md:mb-25">
          <div className="bg-[#ECFBFB] px-10 py-2 text-base font-normal my-14">
            Returning to customer?{" "}
            <span className="text-primary">
              <Link href={"/signin"}>Click Here to Login</Link>
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-25">
            {/* shipping-form */}
            <div className="lg:col-span-2">
              <h2 className="font-medium text-4xl mb-14">Shipping info form</h2>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="flex flex-row col-span-2 gap-2">
                  <div className="flex flex-col w-6/12 gap-2">
                    <label
                      className="text-base font-normal text-black/40"
                      htmlFor="firstName"
                    >
                      First Name*
                    </label>
                    <input className="border p-3 rounded" />
                  </div>
                  <div className="flex flex-col w-6/12 gap-2">
                    <label
                      className="text-base font-normal text-black/40"
                      htmlFor="lastName"
                    >
                      Last Name*
                    </label>
                    <input className="border p-3 rounded" />
                  </div>
                </div>
                <div className="flex flex-col col-span-2 gap-2">
                  <label
                    className="text-base font-normal text-black/40"
                    htmlFor="lastName"
                  >
                    Town / City*
                  </label>
                  <input className="border p-3 rounded" />
                </div>
                <div className="flex flex-col col-span-2 gap-2">
                  <label
                    className="text-base font-normal text-black/40"
                    htmlFor="lastName"
                  >
                    Street Address*
                  </label>
                  <input className="border p-3 rounded" />
                </div>
                <div className="flex flex-col col-span-2 gap-2">
                  <label
                    className="text-base font-normal text-black/40"
                    htmlFor="lastName"
                  >
                    Apartment, floor, etc. (optional)
                  </label>
                  <input className="border p-3 rounded" />
                </div>
                <div className="flex flex-row col-span-2 gap-2">
                  <div className="flex flex-col w-6/12 gap-2">
                    <label
                      className="text-base font-normal text-black/40"
                      htmlFor="lastName"
                    >
                      Phone Number*
                    </label>
                    <input className="border p-3 rounded" />
                  </div>
                  <div className="flex flex-col w-6/12 gap-2">
                    <label
                      className="text-base font-normal text-black/40"
                      htmlFor="lastName"
                    >
                      Email Address*
                    </label>
                    <input className="border p-3 rounded" />
                  </div>
                </div>

                <div className="flex flex-col col-span-2 gap-2">
                  <label
                    className="text-base font-normal text-black/40"
                    htmlFor="lastName"
                  >
                    Order Summery (optional)*
                  </label>
                  <textarea className="border p-3 rounded" />
                </div>

                <label className="flex items-center gap-2 col-span-2 mt-8 text-base font-normal text-black">
                  <input type="checkbox" />
                  Save this information for faster checkout next time
                </label>
              </form>
            </div>

            {/* order-summary */}
            <div className="p-0 lg:p-6 h-fit text-sm">
              <h3 className="font-semibold mb-4">Order Summary</h3>

              <div className="space-y-2">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-2">
                    <Image
                      src={checkoutItem1}
                      alt={"/"}
                      width={50}
                      height={50}
                    />
                    <span>iPhone 13 Pro Max</span>
                  </div>
                  <span>$799</span>
                </div>
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-2">
                    <Image
                      src={checkoutItem2}
                      alt={"/"}
                      width={50}
                      height={50}
                    />
                    <span>HP Laptop</span>
                  </div>
                  <span>$1200</span>
                </div>

                <hr className="text-black/40" />

                <div className="flex justify-between my-4 font-normal text-base">
                  <span>Subtotal</span>
                  <span>$1999</span>
                </div>

                <hr className="text-black/40" />

                <div className="flex justify-between my-4 font-normal text-base">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>

                <hr className="text-black/40" />

                <div className="flex justify-between font-normal text-base">
                  <span>Total</span>
                  <span>$1999</span>
                </div>
              </div>

              {/* payment */}
              <div className="mt-10 space-y-4">
                <p className="font-medium">Choose Payment Method</p>

                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" />
                  Pay with Card
                  <Image src={visa} alt="visa" width={190} height={28} />
                </label>

                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" />
                  Cash on delivery
                </label>
              </div>

              {/* coupon */}
              <div className="mt-10">
                <label htmlFor="Have Cupon /Voucher?">
                  Have Cupon /Voucher?
                </label>
                <div className="flex w-full col-span-2 gap-2 mt-4">
                  <input
                    placeholder="Coupon Code"
                    className="border p-2 w-7/12 rounded"
                  />
                  <button className="bg-primary w-5/12 text-white px-4 rounded">
                    Apply Coupon
                  </button>
                </div>
              </div>

              <button className="w-full bg-primary text-white py-3 rounded mt-10">
                Place Order
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
