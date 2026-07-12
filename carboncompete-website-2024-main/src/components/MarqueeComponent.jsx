/* eslint-disable react/prop-types */
import Marquee from "react-fast-marquee";

export default function MarqueeAnimation({ name, data }) {
  return (
    <div className="mt-20">
      <div className="my-10">
        <p className="relative text-center text-3xl md:text-4xl font-semibold pt-10 pb-5 mt-5">
          <span className="inline-block relative">
            <span className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-green-500"></span>
            {name}
          </span>
        </p>
      </div>

      <div className=" px-5 py-8 md:px-8 md:py-10 mt-[2rem] md:mt-[3rem] lg:mt-[4rem] xl:mt-[5rem]">
        <Marquee
          className="flex flex-row justify-items-center justify-center align-middle"
          autoFill={true}
          speed={200}
        >
          {data.map((element, index) => {
            return (
              <div key={index} className="lg:mx-10">
                <img
                  className="w-8/12 lg:w-10/12"
                  src={element.ImagePath}
                  alt=""
                />
              </div>
            );
          })}
          {data.map((element, index) => {
            return (
              <div key={index} className="lg:mx-10">
                <img
                  className="w-8/12 lg:w-10/12"
                  src={element.ImagePath}
                  alt=""
                />
              </div>
            );
          })}
        </Marquee>
      </div>
    </div>
  );
}
