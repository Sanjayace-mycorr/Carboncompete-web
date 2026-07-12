import React, { useState, useEffect } from "react";
import { clientArticle } from "../services/HomeFeatures.services";

export default function ClientArticle() {
  const [offset, setOffset] = useState(0);
  const slideWidth = 100; // This should match the percentage width of each slide

  const handleSlide = (direction) => {
    setOffset((prevOffset) => {
      const newOffset = prevOffset + direction * slideWidth;
      if (newOffset < 0) {
        return slideWidth * (clientArticle.length - 1); // Go to the last slide if moved before the first slide
      }
      if (newOffset >= slideWidth * clientArticle.length) {
        return 0; // Loop back to the first slide if moved after the last slide
      }
      return newOffset;
    });
  };

  return (
    <div className="mt-20">
      <div className="my-10">
        <p className="relative text-center text-3xl md:text-4xl font-semibold pt-10 pb-5 mt-5">
          <span className="text-[#00CCC0] inline-block relative">
            <span className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-green-500"></span>
            What Clients Say
          </span>
        </p>
      </div>
      <div className="relative overflow-hidden pb-20 pt-5">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${offset}%)` }}
        >
          {clientArticle.map((article, index) => (
            <div
              key={index}
              className="min-w-full p-4 md:p-10 flex flex-col items-center justify-center"
              style={{
                borderColor: article.borderColor,
                backgroundColor: article.backgroundColor,
              }}
            >
              <div className="flex flex-col md:flex-row items-center mb-2 w-full md:ml-20 md:gap-20">
                <img
                  src={article.image}
                  alt={`Slide ${index + 1}`}
                  className="max-w-full h-auto object-contain"
                />
                <div className="mt-4 md:mt-0 md:ml-4 w-full md:w-3/5">
                  <p className="text-white text-lg">{article.title}</p>
                </div>
              </div>
              <div className="text-white md:px-10 mt-2 md:mt-6 mb-10 md:mb-10 md:leading-loose">
                {article.content.map((content, idx) => (
                  <p key={idx} className="mb-4 md:mb-6">{content}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => handleSlide(1)}
          className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-[#D9D9D9] rounded-full opacity-50 w-12 h-12 flex items-center justify-center text-2xl"
        >
          →
        </button>
      </div>
    </div>
  );
}
