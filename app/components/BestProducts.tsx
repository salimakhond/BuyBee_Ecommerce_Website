import React from "react";

const BestProducts = () => {
  return (
    <section className="container mx-auto px-4 md:px-8 lg:px-25">
      <div className="flex items-center justify-between mb-10 md:mb-20">
        <div>
          <h2 className="relative text-xl md:text-4xl font-semibold text-black border-b-4 md:border-b-10 border-primary pb-4">
            Best Selling <span className="text-primary">Products</span>
          </h2>
        </div>
        <div className="">
          <button className=" bg-primary text-white px-12 py-4 rounded-[4px] font-medium text-base">
            View All
          </button>
        </div>
      </div>
      <div>
        <h1>salim</h1>
      </div>
    </section>
  );
};

export default BestProducts;
