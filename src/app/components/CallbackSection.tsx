"use client";
import React from "react";

const CallbackSection: React.FC = () => {
  return (
    <section className="bg-black flex items-center justify-center py-20 px-6">
      <div
        className="
          w-full
          bg-[#1a1a1a]
          rounded-none
          border border-gray-600
          shadow-[0_8px_30px_rgba(0,0,0,0.6)]
          text-center p-12
        "
      >
        <h2 className="text-[50px] font-bold text-white mb-4">REQUEST A CALL BACK</h2>
        <h3 className="text-[30px] font-semibold text-white mb-6">
          Get your Business Right up There
        </h3>

        <p className="text-gray-300 mb-10 leading-relaxed text-[30px] max-w-prose mx-auto">
          When you need intelligent answers to your toughest questions, we’re
          here to help. We’re just a call or email away! Don’t hang back from
          getting in touch with us. We’ll be glad to assist you.
        </p>
        <button
          className="
            bg-[#3a3a3a]
            border border-gray-500
            text-white font-semibold
            px-10 py-3
            shadow-sm
            transition-all
            hover:bg-[#4a4a4a]
          "
        >
          Request a Call Back
        </button>
      </div>
    </section>
  );
};

export default CallbackSection;
