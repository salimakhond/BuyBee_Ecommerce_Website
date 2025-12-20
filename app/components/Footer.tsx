"use client";
import Image from "next/image";
import footer1 from "../../public/footer1.png";
import footer2 from "../../public/footer2.png";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-14 md:pt-25 px-4 md:px-8 lg:px-0">
      <div className="max-w-360 mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between gap-5 lg:gap-20">
          {/* logo-description */}
          <div className="md:w-1/3 mr-0 lg:mr-30">
            <h2 className="text-5xl font-bold font text-white mb-14 md:mb-20">
              BuyBee
            </h2>
            <p className="text-white text-sm font-normal">
              BuyeBee is your one-stop destination for all electronics, fashion,
              and lifestyle products. We connect quality sellers with smart
              buyers — fast, secure, and reliable shopping.
            </p>
            <div className="mt-8">
              <h3 className="font-bold text-2xl mb-5">Check Our App on</h3>
              <div className="flex items-center gap-4">
                <Image
                  src={footer1}
                  alt="Google Play"
                  width={110}
                  height={40}
                  priority
                />

                <Image
                  src={footer2}
                  alt="App Store"
                  width={110}
                  height={40}
                  priority
                />
              </div>
            </div>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-12">
            {/* links */}
            <div className="pt-5 md:pt-10">
              <h3 className="font-bold text-2xl mb-6">Quick Links</h3>
              <ul className="space-y-2 text-sm font-normal">
                <li className="list-disc ml-4">
                  <a
                    href="/"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-3/12"
                  >
                    Home
                  </a>
                </li>
                <li className="list-disc ml-4">
                  <a
                    href="/shop"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-2/12"
                  >
                    Shop
                  </a>
                </li>
                <li className="list-disc ml-4">
                  <a
                    href="/about"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-3/12"
                  >
                    About Us
                  </a>
                </li>
                <li className="list-disc ml-4">
                  <a
                    href="/contact"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-4/12"
                  >
                    Contact Us
                  </a>
                </li>
                <li className="list-disc ml-4">
                  <a
                    href="/faq"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-1j/12"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* support */}
            <div className="pt-5 md:pt-10">
              <h3 className="font-bold text-2xl mb-6">Customer Support</h3>
              <ul className="space-y-2 text-sm font-normal">
                <li className="list-disc ml-4">
                  <a
                    href="/help"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-4/12"
                  >
                    Help Center
                  </a>
                </li>
                <li className="list-disc ml-4">
                  <a
                    href="/shipping"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-7/12"
                  >
                    Shipping & Delivery
                  </a>
                </li>
                <li className="list-disc ml-4">
                  <a
                    href="/returns"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-8/12"
                  >
                    Return & Refund Policy
                  </a>
                </li>
                <li className="list-disc ml-4">
                  <a
                    href="/privacy"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-5/12"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li className="list-disc ml-4">
                  <a
                    href="/terms"
                    className="relative text-sm font-normal text-white hover:text-white after:block after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-8/12"
                  >
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>

            {/* contact */}
            <div className="pt-5 md:pt-10">
              <h3 className="font-bold text-2xl mb-6">Contact & Follow Us</h3>
              <ul className="space-y-2 text-sm font-normal">
                <li>
                  Email:{" "}
                  <a
                    href="mailto:support@buyebee.com"
                    className="hover:text-white"
                  >
                    support@buyebee.com
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a href="tel:+8801XXXXXXXXX" className="hover:text-white">
                    +8801XXXXXXXXX
                  </a>
                </li>
                <li>Address: Dhaka, Bangladesh</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Optional: Bottom copyright */}
        <div className="mt-14  border-t border-white/40 pt-14 pb-5 text-center text-white font-normal text-base font-poppins">
          &copy; {new Date().getFullYear()} BuyBee. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
