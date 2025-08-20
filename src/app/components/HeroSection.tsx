"use client";
import React from "react";

const HeroSection: React.FC = () => {
  return (
    <>
     {/* HERO SECTION */}
      <section
        className="relative w-full min-h-screen flex items-start justify-between text-white pt-20 sm:pt-28 md:pt-32 lg:pt-40 bg-black"
        style={{
          backgroundImage: "url('/Group 1.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Content */}
        <div className="relative z-10 container mx-auto flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          {/* Left: Heading */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="font-bold leading-tight">
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                TOGETHER WE
              </span>
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white mt-2 md:ml-8 lg:ml-16 xl:ml-24">
                REINVENTED
              </span>
            </h1>
          </div>

          {/* Right: Paragraph + CTA */}
          <div className="w-full md:w-1/2 mt-8 md:mt-0 text-center md:text-left md:pl-8 lg:pl-12 xl:pl-16">
            <p className="font-medium text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed md:leading-loose text-gray-200 max-w-md mx-auto md:mx-0">
              Together, we can reinvent your business. Reinvention is about
              breaking industry norms. Our wide range of capabilities, ecosystem
              partnerships and unmatched industry expertise can help your
              business become the next best version of itself.
            </p>

            <a
              href="#services"
              className="inline-flex items-center justify-center md:justify-start mt-4 sm:mt-6 text-sm sm:text-base md:text-lg font-semibold group"
            >
              See what we do
              <span className="ml-2 w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 flex items-center justify-center group-hover:bg-blue-700 transition rounded">
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="relative z-20 -mt-100 px-6 lg:px-16">
        <h2 className="text-white text-3xl md:text-4xl font-bold mb-12">
          Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Big Data & Analytics",
              img: "/1.png",
              desc: "We are committed to providing quality products and services that add value to your business and to run your business successfully.",
            },
            {
              title: "Consultancy",
              img: "/2.png",
              desc: "Providing expert business advice and strategic guidance to help your organization thrive.",
            },
            {
              title: "HR & Staffing",
              img: "/3.png",
              desc: "Finding the right talent for your business with comprehensive staffing solutions.",
            },
            {
              title: "Cybersecurity",
              img: "/4.png",
              desc: "Protecting your digital assets with cutting-edge security solutions and protocols.",
            },
            {
              title: "Consultancy",
              img: "/5.png",
              desc: "Specialized consulting services tailored to your industry needs and challenges.",
            },
            {
              title: "Sustainability",
              img: "/6.png",
              desc: "Helping your business go green with sustainable practices and eco-friendly solutions.",
            },
            {
              title: "Cloud",
              img: "/7.png",
              desc: "Cloud solutions for modern businesses to scale and optimize operations.",
            },
            {
              title: "Metaverse",
              img: "/8.png",
              desc: "Exploring virtual spaces for growth and innovative digital experiences.",
            },
          ].map((service, idx) => (
            <div
              key={idx}
              className="relative group overflow-hidden rounded-xl shadow-lg cursor-pointer h-[400px] m-5"
            >
              {/* Background image with fade effect */}
              <div className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-0">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-fill"
                />
              </div>
              {/* Overlay content */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-br from-purple-900/95 to-purple-800/95 opacity-0 group-hover:opacity-100 transition-opacity duration-800">
                <h3 className="text-white font-bold text-xl md:text-2xl">
                  {service.title}
                </h3>
                
                {/* Description that slides in from left */}
                <p className="text-white text-sm md:text-base leading-relaxed transform translate-x-full group-hover:translate-x-0 transition-transform duration-800 delay-100">
                  {service.desc}
                </p>
                
                {/* Button that slides up from bottom */}
                <div className="flex justify-end">
                  <button className="bg-white text-purple-700 px-4 py-2 rounded font-semibold hover:bg-gray-100 translate-y-8 group-hover:translate-y-0 transition-transform duration-800 delay-100">
                    Expand →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default HeroSection;