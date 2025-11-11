import sneakerImage from "../assets/sneaker.jpg";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-brand-light to-brand py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center px-4 sm:px-6 lg:px-8 relative">

        {/* Text Section */}
        <div className="flex-1 text-center md:text-left mt-8 md:mt-0 z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-snug">
            Step into <span className="text-brand-dark">Style</span> with <span className="text-white">SneakX</span>
          </h1>
          <p className="text-neutral-light mb-6 text-base sm:text-lg md:text-xl">
            Discover premium sneakers for every occasion — from streetwear to sport. Shop the latest drops and exclusive collections.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 sm:gap-4">
            <button className="bg-neutral-dark text-white px-6 py-3 rounded-lg hover:scale-105 hover:shadow-lg transition w-full sm:w-auto">
              Shop Now
            </button>
            <button className="bg-white text-neutral-dark px-6 py-3 rounded-lg hover:scale-105 hover:shadow-lg transition w-full sm:w-auto">
              View Collection
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex-1 relative w-full md:w-auto mb-8 md:mb-0">
          {/* Floating Image */}
          <div className="relative w-full md:w-auto">
            <img
              src={sneakerImage}
              alt="Sneakers"
              className="w-full sm:w-3/4 md:w-full lg:w-auto mx-auto rounded-3xl shadow-2xl transform hover:scale-105 transition duration-500 relative z-20"
            />
            {/* New Arrival Badge */}
            <span className="absolute top-4 right-4 bg-brand-dark text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded-full shadow-lg z-30">
              New Arrival
            </span>
          </div>
        </div>

      </div>

      {/* Optional Background Shape */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2 hidden md:block"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full translate-x-1/2 translate-y-1/2 hidden md:block"></div>
    </section>
  );
}
