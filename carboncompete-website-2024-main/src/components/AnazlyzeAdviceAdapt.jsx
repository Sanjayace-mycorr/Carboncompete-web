import { useState, useEffect } from "react";
import { steps } from "../services/AnalyzeAdviceAdapt";

export default function AnalyzeAdviceAdapt() {
  const [selectedStep, setSelectedStep] = useState("01");
  let [element, setElement] = useState(steps[0]);

  const handleClick = (stepNumber) => {
    setSelectedStep(stepNumber);
  };

  useEffect(() => {
    setElement(steps.filter((e) => e.number === selectedStep)[0]);
  }, [selectedStep]);

  useEffect(() => {
    let intervalId = setInterval(() => {
      let idx = steps.indexOf(element);

      if (idx === steps.length - 1) {
        setSelectedStep(steps[0].number);
      } else {
        setSelectedStep(steps[idx + 1].number);
      }
    }, 10000);

    return () => clearInterval(intervalId);
  }, [element]);

  return (
    <div className=" hidden xl:rounded-lg xl:grid xl:grid-cols-5 xl:w-full xl:mt-20 xl:mb-40">
      <div className="col-span-1 flex flex-col mt-12 items-center">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-start ">
            <div className="flex items-center">
              <div
                className={`flex items-center justify-center w-16 h-16 rounded-full ${
                  step.number == selectedStep ? "bg-teal-500" : "bg-gray-400"
                } cursor-pointer`}
                onClick={() => handleClick(step.number)}
              >
                <span className="text-white font-bold">{step.number}</span>
              </div>
              <span className="text-black ml-4 text-base font-bold font-poppins ">
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 ? (
              steps[index].number === selectedStep ? (
                <div className="relative ml-8 flex justify-center">
                  <div className="absolute z-10 h-24 border-[3px] border-customOrange animate-rise "></div>
                  <div className="z-1 h-24 border border-black opacity-80 "></div>
                </div>
              ) : (
                <div className="ml-8 h-24 border border-black opacity-80 "></div>
              )
            ) : null}
          </div>
        ))}
      </div>
      <div
        className="col-span-4 ml-10 px-10 pt-10 pb-4 rounded-3xl h-full flex justify-start"
        style={{
          background: "linear-gradient(to bottom, #FFEFE6 0%, #E6F0FF 100%)",
        }}
      >
        <div className="flex mt-12 flex-col w-1/2 items-start">
          <div className="mb-4 overflow-hidden h-auto" key={element.label}>
            <h1
              className="text-5xl font-bold mb-4"
              style={{
                animation: "slide-in-up 1s ease-out",
                animationFillMode: "forwards",
              }}
            >
              {element.label}
            </h1>
            <p
              className="text-sm font-semibold"
              style={{
                animation: "slide-in-up 1s ease-out",
                animationFillMode: "forwards",
              }}
            >
              {element.content}
            </p>
          </div>
          <div className="mt-10 flex flex-col">
            {element.text.map((el) => (
              <p className="text-sm leading-relaxed" key={el}>
                {el}
              </p>
            ))}
          </div>
        </div>
        <div className="ml-24">
          <img
            src={
              ["Analyze", "Adapt"].includes(element.label)
                ? "/gifs/1st circle Transprency.gif"
                : "/gifs/Cards Transprency.gif"
            }
            alt="My GIF"
            className="object-contain w-96 h-96"
          />
        </div>
      </div>
    </div>
  );
}
