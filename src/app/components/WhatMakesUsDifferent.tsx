"use client";

import { Target, BarChart, Globe, Users, Shield, Leaf } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const features = [
  { icon: Target, label: "Consistency" },
  { icon: BarChart, label: "Improvement" },
  { icon: Globe, label: "Branching" },
  { icon: Users, label: "Expertise" },
  { icon: Shield, label: "Security" },
  { icon: Leaf, label: "Transparency" },
];

const WhatMakesUsDifferent: React.FC = () => {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-[50px] font-bold mb-12">
          What Makes Us Different
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-[40px] justify-items-center">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative flex flex-col items-center text-gray-300"
            >
              {/* Animated border container */}
              <div className="relative p-6 rounded-lg shadow-md flex items-center justify-center w-28 h-28 bg-[#1a1a1a] overflow-hidden">
                {/* Border animation */}
                <span className="absolute inset-0 rounded-lg border-2 border-transparent">
                  <span className="absolute inset-0 rounded-lg border-[3px] border-transparent bg-gradient-to-r from-silver via-white to-silver [mask:linear-gradient(0deg,white,transparent)] animate-border"></span>
                </span>

                {/* Icon */}
                <feature.icon size={40} strokeWidth={2} className="z-10" />
              </div>
              <p className="mt-3 text-2xl">{feature.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Keyframes for shining border */}
      <style jsx>{`
        @keyframes border {
          0% {
            transform: rotate(0deg) translateX(0%);
          }
          100% {
            transform: rotate(360deg) translateX(0%);
          }
        }
        .animate-border {
          animation: border 4s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default WhatMakesUsDifferent;
