import React, { useState, useEffect, useRef } from "react";
import StickyBox from "react-sticky-box";
import BookADemo from "../components/BookADemo";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ProductHero from "../components/ProductHero";

const carbonScoreContent = [
  {
    heading: "Carbon Score",
    imagePath: "/images/whychooseus/productinfo.png",
    status: "inactive",
    content: [
      "Carbon Score is a real-world representation of a product’s emissions from cradle-to-shelf, which is audited continuously. Carbon Score utilizes verifiable data and a bottom-up approach to accurately calculate emissions at the product level.",
      "This approach allows input data with higher granularity to calculate Carbon Score®, enabling ecosystem players to identify key sources of emissions in their supply chain processes for a given product.",
      "Aligning with ISSB and its resultant frameworks and regulations, CarbonCompete® proposes a new methodology, encapsulating the essence of these frameworks, providing a comprehensive and versatile carbon accounting methodology which allows inter-operability across industries and processes, which aligns with PACT framework.",
      "A metric that enables ecosystem players to display a product’s true environmental footprint. Aligned with SBTI and ISSB guidelines, the Carbon Score provides comprehensive insights on a product’s real environmental footprint, allowing ecosystem players to optimize their product environmental footprint and leverage a product’s Carbon Score to gain an edge over other market players.",
    ],
  },
  {
    heading: "Carbon Confidence Score",
    imagePath: "/images/whychooseus/productinfo.png",
    status: "inactive",
    content: [
      "Carbon Confidence Score proposes a new solution by quantifying the level of confidence in each set emissions data provided for calculation, with the aim of ensuring data transparency, integrity, and veracity. Carbon Confidence Score enables and drives trust amongst the ecosystem players whilst advocating data auditability and traceability.",
      "Since the inception of the Carbon Confidence Score, we aligned it with the PACT framework and take it further to establish an industry leading confidence model that may eventually be adopted by the ecosystem.",
    ],
  },
  {
    heading: "Carbon Canvas",
    imagePath: "/images/whychooseus/canvas.png",
    status: "inactive",
    content: [
      "The Carbon Canvas is a dynamic traceability engine, allowing ecosystem players to trace their emissions across the product’s supply chain both upstream and downstream. Identify key sources of emission, missing data from value chain participants and supplier constraints to streamline your emissions reduction protocols.",
      "Using the Carbon Canvas’s Drag and Drop tool, ecosystem players can simulate impacts of different supply chain models, changing value chain participants and the financial cost related to these investments, enabling them to make more judicious sustainability choices and optimize their supply chain emissions.",
    ],
  },
  {
    heading: "Carbon Advise",
    imagePath: "/images/whychooseus/advice.png",
    status: "inactive",
    content: [
      "Paired with Carbon Canvas, we are introducing Carbon Advise, our recommendation engine providing ecosystem players suggestions to make their supply chains much more carbon efficient.",
      "Taking financial costs and sustainability as inputs in our proprietary model, we can recommend alternate value chain participants and newer innovative processes to optimize their emissions and improve on their sustainability targets.",
    ],
  },
  {
    heading: "Automated LCA Generation",
    imagePath: "/images/whychooseus/canvas.png",
    status: "active",
    content: [
      "Paired with Carbon Canvas, we are introducing Carbon Advise, our recommendation engine providing ecosystem players suggestions to make their supply chains much more carbon efficient.",
      "Taking financial costs and sustainability as inputs in our proprietary model, we can recommend alternate value chain participants and newer innovative processes to optimize their emissions and improve on their sustainability targets.",
    ],
  },
];

const Lca = () => {
  const [openDemo, setOpenDemo] = useState(false);

  const [sections, setSections] = useState(
    carbonScoreContent.map((content, index) => ({
      ...content,
      status: index === 0 ? "active" : "inactive", // Initially set the first item to active
    }))
  );

  const sectionRefs = useRef(sections.map(() => React.createRef()));

  const activateSection = (index) => {
    setSections((currentSections) =>
      currentSections.map((section, idx) => ({
        ...section,
        status: idx === index ? "active" : "inactive",
      }))
    );
  };

  useEffect(() => {
    const observers = sectionRefs.current.map((ref, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            activateSection(index);
          }
        },
        { threshold: 0.5 }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return observer;
    });

    return () => {
      observers.forEach((observer, index) => {
        if (sectionRefs.current[index].current) {
          observer.unobserve(sectionRefs.current[index].current);
        }
      });
    };
  }, []);

  return (
    <div className="">
      <div className="px-5 md:px-14 py-10 relative">
        <ProductHero />
        <div className="absolute right-0 w-[30%] h-[150%] flex-shrink-0 rounded-3xl filter blur-3xl bg-teal-gradient" />
        <div className="absolute right-0 w-[45%] h-[150%] flex-shrink-0 filter blur-xl top-0" />
      </div>
      <div className="h-10 lg:h-20"></div>
      <div className="space-y-10 md:space-y-28 px-5 md:px-14">
        <div className="grid lg:grid-cols-[30%_70%] gap-10">
          {/* First section: 30% width on desktop, full width on mobile */}
          <StickyBox offsetTop={20} offsetBottom={20}>
            <div className="hidden lg:block p-4 sticky top-40">
              <div className="flex items-start">
                <div className="border-l-4 border-teal-500 mr-4"></div>
                <div>
                  <ul className="text-gray-700">
                    {sections.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center cursor-pointer"
                        onClick={() => activateSection(index)}
                      >
                        <div
                          className={`border-l-2 pl-2 py-2 ${
                            item.status === "active"
                              ? "border-[#00CCC0]"
                              : "border-gray-400"
                          }`}
                        >
                          <span
                            className={`ms-2 ${
                              item.status === "active"
                                ? "text-[#00CCC0]"
                                : "text-gray-400"
                            }`}
                          >
                            {item.heading}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-row gap-10 items-center mt-[230px]">
                    <button
                      onClick={() => {
                        setOpenDemo(true);
                      }}
                      className="py-3 px-6 bg-[#00CCC0] rounded-lg text-white hidden lg:flex justify-between items-center"
                    >
                      <span>Book a Demo</span>
                      <ArrowForwardIcon sx={{ mx: 1 }} />
                    </button>
                  </div>
                  <div className="z-50">
                    <BookADemo open={openDemo} setOpen={setOpenDemo} />
                  </div>
                </div>
              </div>
            </div>
          </StickyBox>

          {/* Second section: 70% width on desktop, full width on mobile */}
          <div className="col-span-1 lg:col-span-1">
            <div>
              {sections.map((section, index) => (
                <div
                  key={index}
                  ref={sectionRefs.current[index]}
                  className={`relative p-4 lg:p-6 bg-gray-200 rounded-lg pb-10 mb-20`}
                >
                  <div className="text-xl lg:text-2xl">
                    <p className="text-[#00CCC0] font-semi">
                      {section.heading}
                    </p>
                  </div>
                  <div className="w-full text-center mt-8 lg:mt-12">
                    <img
                      src={section.imagePath}
                      alt={section.heading}
                      className="mx-auto max-w-[80%] md:max-w-[60%] lg:max-w-[50%]"
                    />
                  </div>
                   <div className="px-1 md:px-6 py-1 text-gray-900 text-sm leading-relaxed">
                    {section.content.map((paragraph, pIndex) => (
                      <p className="mt-4" key={pIndex}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lca;
