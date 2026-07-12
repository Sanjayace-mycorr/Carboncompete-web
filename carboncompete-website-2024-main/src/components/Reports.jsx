import Marquee from "react-fast-marquee";
import { marqueeoptions1 } from "../services/Marquee.services";

export default function Reports() {
  return (
    <div className="flex flex-col lg:flex-row align-middle justify-between items-stretch mt-20 h-auto gap-20">
      <div className="flex flex-col gap-6 md:gap-7 lg:gap-8 xl:gap-10  lg:w-6/12 xl:w-5/12">
        <img src="/images/ship_Image.svg"  className="hidden md:block"/>
        <div className="border-2 border-[#00C9D2] rounded-xl px-5 py-10 flex-1">
          <Marquee
            className="flex flex-row justify-items-center justify-center align-middle"
            autoFill={true}
            speed={200}
          >
            {marqueeoptions1.map((element, index) => (
              <div key={index} className="mx-10">
                <img src={element.ImagePath} alt="" />
              </div>
            ))}
            {marqueeoptions1.map((element, index) => (
              <div key={index} className="mx-10">
                <img src={element.ImagePath} alt="" />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
      <div className="flex p-2 flex-col rounded-lg bg-[#F5F5F5] px-8 py-7 gap-8 md:justify-between w-full h-auto flex-1">
        <div className="">
          <p className="rounded-lg p-2 bg-[#1F1F1F] text-white w-fit">
            ENTERPRISE
          </p>
        
          <div className="flex flex-col text-black text-2xl font-semibold mt-10  w-fit  ">
            <p>Assurance-grade sustainability  </p>
            <p>reporting for every major climate </p>
            <p>disclosure.</p>
          </div>
        </div>
        <div className="">
        <p className="text-xl font-semibold text-black">Regulatory Reporting</p>
        <p className="text-xl font-semibold text-black">Investor Reporting</p>
        </div>

      </div>
    </div>
  );
}
