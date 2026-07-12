import { useState } from "react";
import { planningOptions } from "../services/pricing.services";

export default function PricingCards() {
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div className="mt-20">
      <div className="flex  flex-col lg:flex-row gap-10 align-middle items-center justify-center">
        {planningOptions.map((el, index) => (
          <div
            className={`flex flex-col gap-10 rounded-xl py-8 px-10 h-[800px] flex-1 `}
            style={{ backgroundColor: el.boxColor }}
            key={index}
          >
            <div className="flex flex-col">
              <p className={`text-xl`} style={{ color: el.titleTextColor }}>
                {el.title}
              </p>
              <p>{el.discountText}</p>
            </div>
            <p className="">{el.features}</p>
            <a href={el.zohoLink} target="_blank" className="rounded-2xl p-4 border-2 flex items-center justify-center transition-colors duration-300" style={{
                backgroundColor: hoverIndex === index ? el.hoverBoxColor : el.choosePlanBoxColor,
                borderColor: el.titleTextColor,
                color: hoverIndex === index ? el.hoverTextColor : el.choosePlanTextColor,
              }}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}>
            <button
              
              
            >
              
                {hoverIndex === index ? (
                  <div className="flex gap-4">
                    <p>Choose Plan</p>
                    <img src="/images/arrow_left_alt.svg" alt="Arrow" />
                  </div>
                ) : (
                  "Choose Plan"
                )}
              
            </button>
            </a>
            <div className="flex flex-col gap-3">
              <p className="text-xl text-black">Featured Services</p>
              {el.featuredServices.map((li, index) => (
                <div className="flex flex-row gap-4 mt-4" key={index}>
                  <img src={el.checkBoxImage} alt="Checkbox" />
                  <p>{li}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
