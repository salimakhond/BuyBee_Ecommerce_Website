import Image from "next/image";
import Link from "next/link";
import { IoCartOutline } from "react-icons/io5";

const BestProducts = () => {
  const bestSellingProducts = [
    {
      id: 1,
      img: "/selling/selling1.png",
      name: "ASUS FHD Gaming Laptop",
      price: 960,
      prev_price: 1160,
    },
    {
      id: 2,
      img: "/selling/selling2.png",
      name: "RGB liquid CPU Cooler",
      price: 1160,
      prev_price: null,
    },
    {
      id: 3,
      img: "/selling/selling3.png",
      name: "GP11 Shooter USB Gamepad",
      price: 550,
      prev_price: null,
    },
    {
      id: 4,
      img: "/selling/selling4.png",
      name: "Quilted Satin Jacket",
      price: 750,
      prev_price: null,
    },
  ];

  return (
    <section className="container mx-auto px-4 md:px-8 lg:px-25 mb-10! md:mb-14!">
      <div className="flex items-center justify-between mb-10 md:mb-20">
        <div>
          <h2 className="relative text-lg md:text-4xl font-semibold text-black border-b-4 md:border-b-10 border-primary pb-4">
            Best Selling <span className="text-primary">Products</span>
          </h2>
        </div>
        <div className="">
          <button className="bg-primary text-white px-6 md:px-12 py-3 md:py-4 rounded font-medium text-base">
            <Link href={"/"}>View All</Link>
          </button>
        </div>
      </div>
      <div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 md:gap-x-8 md:gap-y-15">
          {bestSellingProducts.map((product) => (
            <div key={product.id} className=" relative">
              {/* Image wrapper */}
              <div className="relative ">
                <div className="flex items-center justify-center rounded-t bg-[#F5F5F5] px-10 py-5">
                  <Image
                    src={product.img}
                    alt={product.name}
                    width={158}
                    height={166}
                    className="object-cover"
                  />
                </div>

                <button className="bg-primary text-white py-3 w-full rounded-b font-normal text-sm flex justify-center items-center gap-2">
                  <IoCartOutline size={20} />
                  <Link href={"/"}>Add To Cart</Link>
                </button>
              </div>

              <div className="mt-4">
                <h3 className="mt-4 font-medium text-base mb-2 text-black">
                  {product.name}
                </h3>

                <p className="font-medium text-base text-[#DB4444] mb-2">
                  ${product.price.toFixed(2)}{" "}
                  {product.prev_price && (
                    <span className="line-through text-[#000000]/50 ml-1">
                      ${product.prev_price?.toFixed(2)}
                    </span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestProducts;
