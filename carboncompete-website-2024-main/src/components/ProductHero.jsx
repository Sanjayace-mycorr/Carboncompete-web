import { useState } from "react";
import BookADemo from "./BookADemo";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const ProductHero = () => {
  const [openDemo, setOpenDemo] = useState(false);

  return (
    <div className=" pt-28">
      <div className="grid grid-cols-1 md:grid-cols-2 items-start ">
        <div className="flex flex-col md:mt-14">
          <div className="max-w-xl mb-6 leading-10	 ">
            <div className="flex flex-col gap-5">
              <div className="flex max-w-[330px] w-full justify-between items-center">
                {/* <div className=" w-1/2 md:w-[150px]  h-[4px]  bg-black" /> */}
                {/* <h5 className='tracking-wide'>CARBON COMPETE</h5> */}
              </div>
              {/* <h1 className="text-3xl font-[500] md:font-[400] text-gray-900 sm:text-5xl lg:text-[48px] flex flex-col justify-center ">
                Driving behavioral
                <span className="font-[400] text-primary"> change </span>
                through product Level carbon accounting
              </h1> */}
              <div>
                {/* <h1 className="text-xl font-[500] md:font-[400] text-gray-900 sm:text-2xl lg:text-[30px] flex flex-col justify-center mb-2 lg:mb-8"> */}
                <h1 className="text-xl font-[500] md:font-[400] text-gray-900 text-2xl lg:text-3xl flex flex-col justify-center mb-2 lg:mb-8 break-words">
                  Enabling AI driven Sustainable
                  <div className="font-[400] my-3 lg:my-6 mt-5">
                     Supply Chain <span className="text-primary"> Resiliency, </span>
                  </div>
                  <span className="font-[400] text-primary">
                   Traceability and Transparency</span>
                </h1>

                <div className="mb-8 md:text-sm">
                  <p className="text-gray-1200 leading-normal me-3">
                    <br />
                    Carbon Score is a real-world representation of a
                    {/* </p>
                  <p className="text-gray-700 leading-normal"> */}
                    product’s emissions from cradle-to-shelf
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row gap-10 items-center">
            <button
              onClick={() => {
                setOpenDemo(true);
              }}
              className="py-3 px-6 bg-[#00CCC0] rounded-lg text-white lg:flex justify-between items-center "
            >
              <span className="text-sm lg:text-base">Book a Demo</span>
              <ArrowForwardIcon sx={{ mx: 1 }} />
            </button>
          </div>
        </div>
        <BookADemo open={openDemo} setOpen={setOpenDemo} />

        <div className=" flex justify-center items-center">
          <img className=" w-fit  " src="/images/Product2.png" alt="" />
        </div>
      </div>
      {/* <img
        src="/images/graph.png"
        alt="graph"
        className="absolute bottom-0 right-10 hidden lg:block lg:h-[475px] lg:w-[882px] opacity-50 object-fit "
      /> */}
    </div>
  );
};

export default ProductHero;
