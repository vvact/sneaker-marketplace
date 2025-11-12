import { useState, useEffect } from "react";
import sneakerImage from "../assets/sneaker.jpg";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { number: "2K+", label: "Happy Customers" },
    { number: "50+", label: "Brands" },
    { number: "100%", label: "Authentic" },
  ];

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-brand to-brand-dark min-h-screen flex items-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-0">
        {/* Text Section */}
        <div className={`flex-1 text-center lg:text-left mt-12 lg:mt-0 space-y-8 transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-4">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-white/90 text-sm font-medium">New Collection Just Dropped</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Step into{" "}
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Style
            </span>{" "}
            with{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-brand-light to-white bg-clip-text text-transparent">
                SneakX
              </span>
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-brand-light to-transparent"></span>
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl text-white/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Discover premium sneakers for every occasion — from streetwear to sport. 
            Shop the latest drops and exclusive collections with{" "}
            <span className="text-white font-semibold">free shipping</span> on all orders.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-6 py-4">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className="text-center lg:text-left transition-all duration-500 delay-200"
                style={{ transitionDelay: `${index * 100 + 500}ms` }}
              >
                <div className="text-2xl font-bold text-white">{stat.number}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
            <button className="group relative bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 active:scale-95 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-light to-brand-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center justify-center gap-2">
                Shop Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>

            <button className="group relative bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:border-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 active:scale-95">
              <span className="relative z-10 flex items-center justify-center gap-2">
                View Collection
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className={`flex-1 relative w-full lg:w-auto mb-8 lg:mb-0 transition-all duration-1000 delay-300 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}>
          <div className="relative w-full max-w-2xl mx-auto">
            {/* Main Image Container */}
            <div className="relative">
              {/* Floating Elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-brand-light to-brand-dark rounded-2xl rotate-12 animate-float shadow-2xl"></div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 backdrop-blur-md rounded-xl -rotate-6 animate-float delay-1000 shadow-2xl border border-white/20"></div>
              
              {/* Main Image */}
              <div className="relative z-20 transform hover:scale-105 transition-transform duration-700">
                <img
                  src={sneakerImage}
                  alt="Premium Sneakers Collection"
                  className="w-full max-w-md lg:max-w-2xl mx-auto rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                />
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-light/20 to-brand-dark/20 rounded-3xl blur-xl -z-10 scale-105"></div>
              </div>

              {/* New Arrival Badge */}
              <div className="absolute top-6 right-6 z-30">
                <div className="relative">
                  <div className="bg-gradient-to-r from-green-400 to-emerald-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-2xl transform hover:scale-110 transition-transform duration-300">
                    New Arrival
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-600 rounded-full blur-sm -z-10 animate-pulse"></div>
                </div>
              </div>

              {/* Price Tag */}
              <div className="absolute bottom-6 left-6 z-30 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-2xl">
                <div className="text-white text-sm opacity-90">Starting at</div>
                <div className="text-2xl font-bold text-white">$129<span className="text-sm font-normal">.99</span></div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-brand-light/30 to-brand-dark/30 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}