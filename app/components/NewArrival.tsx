import Image from "next/image";
import newArrival1 from "../../public/newArrival/newArrival1.png";
import newArrival2 from "../../public/newArrival/newArrival2.png";
import newArrival3 from "../../public/newArrival/newArrival3.png";

export default function NewArrival() {
  return (
    <section className="container mx-auto px-4 md:px-8 lg:px-25 mb-10! md:mb-14!">
      <div className="flex items-center justify-between mb-10 md:mb-20">
        <div>
          <h2 className="relative text-lg md:text-4xl font-semibold text-black border-b-4 md:border-b-10 border-primary pb-4">
            New <span className="text-primary">Arrival</span>
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* top-img */}
        <div className="md:col-span-8 w-full h-161.75 relative">
          <Image
            src={newArrival1}
            alt="newArrival1"
            fill
            className="object-cover"
          />
        </div>

        <div className="md:col-span-4 w-full h-161.75 relative">
          <Image
            src={newArrival2}
            alt="newArrival2"
            fill
            className="object-cover"
          />
        </div>

        {/* bottom-img */}
        <div className="md:col-span-12 w-full h-144.5 relative">
          <Image
            src={newArrival3}
            alt="newArrival3"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
