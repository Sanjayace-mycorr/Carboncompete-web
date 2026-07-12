import { ourPartners } from "../services/HomeFeatures.services";

export default function Partners() {
  return (
    <div className="mt-20">
      <div className="my-10">
        <p className="relative text-center text-3xl md:text-4xl font-semibold pt-10 pb-5 mt-5">
          <span className="inline-block relative">
            <span className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-green-500"></span>
            Partners and Clients
          </span>
        </p>
      </div>

      <div className="px-5 py-8 md:px-8 md:py-10 mt-[2rem] md:mt-[3rem] lg:mt-[4rem] xl:mt-[2rem]">
        <div className="flex flex-wrap justify-center items-center max-w-6xl mx-auto">
          {ourPartners.map((partner, index) => (
            <div key={index} className="flex justify-center items-center w-1/3 md:w-1/4 lg:w-1/5 p-4">
              <img
                src={partner.image}
                alt={`Partner ${index}`}
                className="max-w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
