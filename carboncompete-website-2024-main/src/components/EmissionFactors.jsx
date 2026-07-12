import { useNavigate } from "react-router-dom";

import { Reveal } from "react-awesome-reveal";
import { keyframes } from "@emotion/react";
export default function EmissionFactors() {
  const navigate = useNavigate();
  const customAnimation = keyframes`
  from {
    opacity: 0;
    transform: translate3d(-50px, -50px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;
  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo(0, 0); // Scroll to the top of the page
  };

  return (
    <div className="mt-10 bg-[#E6F4F4] rounded-lg flex flex-col md:flex-row py-4 px-10 md:py-6 md:px-12 lg:py-8 lg:px-16 xl:py-10 xl:px-20 gap-20 md:gap-[5rem] lg:gap-[10rem] xl:gap-[20rem]">
      <div className="mx-auto md:ml-6 lg:ml-8 xl:ml-10">
   
        <Reveal keyframes={customAnimation} triggerOnce={true}><img src="/images/Emission_Factor_Image.svg" alt="EmissionFactor" /></Reveal>
      </div>
      <div className="flex flex-col gap-[2rem] md:gap-[3rem] lg:gap-[4rem] xl:gap-[5rem] my-auto">
        <div className="flex flex-col gap-4">

            <p className="text-xl md:text-xl lg:text-2xl font-semibold text-black">Ready to Dive In?</p>
        
            <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#00CCC0]">30,000+ Emission Factors</p>
        
        </div>
  
          <button className="bg-black px-8 py-4 text-white text-xl w-fit rounded-full mx-auto md:mx-0" onClick={() => handleNavigate("/contact")}>Contact Us</button>
 
      </div>
    </div>
  );
}
