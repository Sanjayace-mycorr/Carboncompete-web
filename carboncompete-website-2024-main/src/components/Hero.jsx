import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookADemo from "./BookADemo";
import heroImage from "../../public/images/hero-mountain.png";
import ReachOut from "./ReachOut";
// import aistart from "../../public/icons";

export const Hero = () => {
  const [openDemo, setOpenDemo] = useState(false);
  const [openCall, setOpenCall] = useState(false);
  const handleNavigate = useNavigate();

  return (
    <>
      <BookADemo open={openDemo} setOpen={setOpenDemo} />
      <ReachOut open={openCall} setOpen={setOpenCall} />

      <div className="w-full h-screen bg-no-repeat bg-cover bg-[url('/images/hero-mou.png')]">
        <div className="mx-auto h-full flex items-center justify-between py-10 lg:ml-20 px-4 lg:px-8">
          <div className="mt-60 lg:w-fit max-w-4xl">
            <div className="text-left text-white">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight uppercase">
                Empower
              </h1>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl text-[#0cc186] mt-2">
                Sustainable Supply Chains with
              </h2>
              <div className="relative">
                <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl text-white mt-2 ">
                  CarbonGPT
                </h3>
              </div>
              <p className="mt-2">
                 Your Path to a{" "}
                <span className="text-[#0cc186] font-semibold">Greener</span>{" "}
                Future Starts Here.
              </p>
            </div>
            <div className="mt-5 flex flex-col md:flex-row gap-4 md:gap-10">
              <button
                className="flex items-center gap-2 justify-center text-white border-2 w-[211px] px-3 py-2 lg:px-5 lg:py-3 xl:px-6 xl:py-4 rounded-full text-center"
                onClick={() => handleNavigate("/contact")}
              >
                <p>Reach out to us</p>
                <img src="/images/arrow_left_alt.svg" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
