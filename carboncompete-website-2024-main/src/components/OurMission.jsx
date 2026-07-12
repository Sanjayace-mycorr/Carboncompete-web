/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from "react";
import { OurMissions } from "../services/OurMission.services";

export default function OurMission() {
  const defaultContent = {
    title: "Our Mission",
    content:
      "CarbonCompete has developed an innovative software platform, Carbon Intel, to propose an integrated solution for ecosystem players, equipped with various features which allow monitoring, reporting and verification while introducing novelty around each of these capabilities. Our solution tackles current supply chain sustainability challenges by allowing ecosystem players to design, track and reduce supply chain emissions using our Carbon Canvas.",
  };

  const [leftCardContent, setLeftCardContent] = useState(defaultContent);
  const [selectedCardIndex, setSelectedCardIndex] = useState(null);
  const [timer, setTimer] = useState(null);
  const cardsRef = useRef();
  const contentRef = useRef();

  const handleCardClick = (index, title, content) => {
    if (timer) {
      clearTimeout(timer);
    }
    setSelectedCardIndex(index);
    setLeftCardContent({ title, content });
    const newTimer = setTimeout(() => {
      setLeftCardContent(defaultContent);
      setSelectedCardIndex(null);
    }, 8000);
    setTimer(newTimer);

    // Scroll to the content area on mobile view
    if (window.innerWidth < 1024) {
      contentRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClickOutside = (event) => {
    if (cardsRef.current && !cardsRef.current.contains(event.target)) {
      setLeftCardContent(defaultContent);
      setSelectedCardIndex(null);
      if (timer) {
        clearTimeout(timer);
      }
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [timer]);

  return (
    <div className="mt-20 xl:mt-20 flex flex-col lg:flex-row gap-10" ref={cardsRef}>
      <div ref={contentRef} className="p-10 shadow-lg rounded-lg flex flex-col w-full bg-[#00CCC01A] border-2 border-[#00CCC0]">
        <h2 className={`text-4xl font-bold text-[#00CCC0] `}>
          {leftCardContent.title}
        </h2>
        <p className="lg:w-10/12 xl:w-9/12 mt-4">{leftCardContent.content}</p>
        <img src="/images/OurMission_Image.svg" alt="" className="mt-2"/>
      </div>
      <div className="grid lg:grid-cols-2 gap-4 w-full">
        {OurMissions.map((mission, index) => (
          <div
            key={index}
            style={{ backgroundColor: mission.backgroundColor, color: mission.color, borderColor: mission.color }}
            className={`bg-white p-10 shadow-lg rounded-lg cursor-pointer border-2`} 
            onClick={() => handleCardClick(index, mission.title, mission.content)}
          >
            <img src={mission.image} alt={mission.title} className={`mb-4 mx-auto w-[15rem] h-[10rem] transition-transform duration-300 ease-in-out ${selectedCardIndex === index ? 'scale-110' : ''}`} />
            <h3 className={`text-lg font-bold text-center text-black`}>
              {mission.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
