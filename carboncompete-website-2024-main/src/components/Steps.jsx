/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Link } from 'react-scroll';

const stepsData = [
  {
    name: "Industry Challenge",
    body: "According to BCG GAMMA Survey in October 2021, solely 9% of ecosystem players can comprehensively, ",
    fullBody: "According to BCG GAMMA Survey in October 2021, solely 9% of ecosystem players can comprehensively measure their total greenhouse gas emissions. Current companies are failing to exhaustively measure their emissions. 81% of companies omit their internal emissions while 66% omit their value chain emissions, all of which comprise of Scope 3 emissions, the emissions which are not accounted for properly.",
    icon: "/icons/industry_challenge.svg",
    img: "/icons/industry_color_icon.svg"
  },
  {
    name: "Lack of Data Integrity",
    body: "The absence of data integrity and transparency in emission accounting practices",
    fullBody: "The absence of data integrity and transparency in emission accounting practices hampers the accurate reporting of emissions and sustainability metrics by the company, creating a potential misrepresentation of its environmental impact and fostering scepticism about the authenticity of its claimed environmental performance.",
    icon: "/icons/green_washing.svg",
    img: "/icons/green_color.svg"
  },
  {
    name: "Lack Of Automation",
    body: "Current life cycle assessment reporting is costly, laborious, and time-consuming process which yields referential, ",
    fullBody: "Current life cycle assessment reporting is costly, laborious, and time-consuming process which yields referential data rather than real-time data. According to BCG GAMMA survey on October 2021, 86% of organizations who participated in the manually record and report emissions using spreadsheets. In addition, product life cycle assessment reports are often analogous to financial models, often employing a top-down method for life cycle assessment. These factors degrade the veracity of current product LCA reports, becoming a tool purely for sustainability reporting.",
    icon: "/icons/lack_automation.svg",
    img: "/icons/lack_automation_color.svg"
  },
  {
    name: " Lack of Scope 3 Accounting",
    body: "Scope 3 emissions account for highest proportion of emissions of a company’s emissions however, they are often, ",
    fullBody: "Scope 3 emissions account for highest proportion of emissions of a company’s emissions however, they are often the hardest emissions to account for. Although many ecosystem players want to increase their scope of accounting, they lack proper knowledge, information and tools to account for their extended scope 3 value chain",
    icon: "/icons/scope3.svg",
    img: "/icons/scope3_color.svg"
  },
]


export const Steps = ({ setContent }) => {

  const [view, setView] = useState(0)

  useEffect(() => {
    setContent({
      name: stepsData[view].name,
      fullBody: stepsData[view].fullBody,
      img: stepsData[view].img
    })
  }, [])

  const handleClick = (index, img, name, fullBody) => {
    setContent({
      name: name,
      fullBody: fullBody,
      img: img
    })
    setView(index)
  }

  return (
    <div className="mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl">
      <div className="grid gap-6 row-gap-30 lg:grid-cols-1">
        <div className="">
          {
            stepsData.map((stepData, index) => {
              return (
                <Link key={`step-${index}`} className="flex h-max " to="targetElementMission" spy={true} smooth={true} offset={-70} duration={500}>
                  <div className="flex flex-col items-center mr-4">
                    <div>
                      <div className="flex items-center justify-center border rounded-2xl h-14 w-14 bg-custom-gradient cursor-pointer" onClick={() => handleClick(index, stepData.img, stepData.name, stepData.fullBody)}>
                        <img src={stepData?.icon} alt={stepData?.name} />
                      </div>
                    </div>
                    <div className={`w-px h-full bg-gray-300 ${index + 1 === stepsData.length ? "hidden" : 'visible'}`} />
                  </div>
                  <div className="pt-1 pb-12 md:pb-16">
                    <p className={`mb-2 text-lg font-bold cursor-pointer ${view === index ? "text-primary" : ""}`} onClick={() => handleClick(index, stepData.img, stepData.name, stepData.fullBody)}>{stepData?.name}</p>
                    <p className="text-gray-700">
                      {stepData?.body}
                    </p>
                    {/* <Link className='flex w-[132px] cursor-pointer' to="targetElementMission" spy={true} smooth={true} offset={-70} duration={500}> */}
                      <p href="#our_mission" className=" text-primary font-semibold cursor-pointer underline" onClick={() => handleClick(index, stepData.img, stepData.name, stepData.fullBody)}>Read More</p>
                    {/* </Link> */}
                  </div>
                </Link>
              )
            })
          }
        </div>
      </div>
    </div>
  );
};