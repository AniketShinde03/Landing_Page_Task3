import React from "react";

const CompanyOverview: React.FC = () => {
  return (
    <section className="w-full bg-black py-8 md:py-12 lg:py-16">
      {/* Text */}
      <div className="text-center md:text-start px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <h3 className="text-[#595959] text-lg sm:text-xl md:text-2xl lg:text-3xl font-normal mt-2 mb-3 md:mb-4">
          The reason why Blackcoffer stands out
        </h3>
        <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold mt-2 mb-6 md:mb-8">
          Blackcoffer Unfolds Solutions To Everything
        </h1>
      </div>
      
      {/* Image with responsive padding */}
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-4 md:mt-6">
        <img
          src="/Group 45.png"
          alt="Company Overview"
          className="w-full h-auto object-contain"
        />
      </div>
    </section>
  );
};

export default CompanyOverview;