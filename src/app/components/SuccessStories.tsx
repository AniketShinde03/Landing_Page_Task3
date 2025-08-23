"use client";

import React from "react";

const stories = [
  {
    date: "February 28, 2024",
    title: "MVP for a software that analyses content from audio (Pharma-based)",
    subtitle: "Report Scraping",
  },
  {
    date: "February 28, 2024",
    title: "Text Summarizing Tool to summarize pubmed medical content",
    subtitle: "",
  },
  {
    date: "March 17, 2024",
    title:
      "Efficient Supply Chain Assessment: Overcoming Technical Hurdles for Web Application Development",
    subtitle: "",
  },
  {
    date: "March 17, 2024",
    title:
      "Streamlined Integration: Interactive Brokers API with Python for Desktop Trading Application",
    subtitle: "",
  },
];

const SuccessStories: React.FC = () => {
  return (
    <section className="bg-black text-white py-16 font-[Inter]">
      <div className="mx-[65px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-[50px] font-bold ">Success Stories</h2>
          <a
            href="#"
            className="text-white flex items-center gap-2 text-[50px]"
          >
            Read all stories <span className="text-blue-500">→</span>
          </a>
        </div>

        {/* Infinite Marquee */}
        <div className="overflow-hidden relative">
          <div className="flex animate-marquee">
            {/* duplicate content twice for seamless looping */}
            {[...stories, ...stories].map((story, index) => (
              <div
                key={index}
                className="min-w-[500px] max-w-[800px] px-6 flex-shrink-0"
              >
                <p className="text-gray-400 text-[50px] mb-3">{story.date}</p>
                {story.subtitle && (
                  <h4 className="text-2xl font-semibold mb-2">
                    {story.subtitle}
                  </h4>
                )}
                <p
                  className="font-semibold"
                  style={{
                    fontSize: "50px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                  }}
                >
                  {story.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Keyframes for true infinite scroll */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 8s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default SuccessStories;
