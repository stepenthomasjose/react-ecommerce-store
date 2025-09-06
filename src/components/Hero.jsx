import React from "react";

const Hero = () => {
  return (
    <div className="bg-gradient-to-r from-[#10b981] to-[#059669] w-full max-w-[950px] mx-auto mt-10 rounded-2xl px-4 py-10 sm:px-8 sm:py-16">
      <div className="flex flex-col items-center text-center space-y-4 sm:space-y-6">
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-snug">
          Welcome to Store
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-white max-w-[600px]">
          Discover the latest products with unbeatable deals. Shop with
          confidence and enjoy a seamless experience.
        </p>

        <button className="bg-white text-[#10b981] px-5 py-2 sm:px-6 sm:py-3 rounded-full font-semibold text-sm sm:text-lg hover:bg-gray-100 transition">
        <a href="#products">  View Products</a>
        </button>
      </div>
    </div>
  );
};

export default Hero;

