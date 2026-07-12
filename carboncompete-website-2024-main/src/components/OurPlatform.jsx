import { ourPlatform } from "../services/HomeFeatures.services";

export default function OurPlatform() {
  return (
    <fieldset className="pt-10 bg-[#FEFEFD] rounded-lg flex flex-col gap-10 w-full mt-20">
      <legend className="p-1 text-3xl font-semibold text-[#000]">Our Platform</legend>
      <div className="flex flex-wrap justify-between gap-10">
        {ourPlatform.map((el, index) => (
          <div
            key={index}
            className="flex-1 min-w-[300px] border-2 rounded-lg p-6 hover:scale-105 transition-transform duration-300 flex flex-col justify-between"
            style={{
              background: el.backgroundColor,
              borderColor: el.borderColor,
            }}
          >
            <div className="flex flex-col gap-3 pt-4">
              <p className="text-2xl text-center font-medium leading-loose">{el.title}</p>
              <img
                src={el.image}
                alt={el.title}
                className="mx-auto my-4 w-24 h-24 object-cover" // Adjust width and height here
              />
            </div>
            <div className="hidden md:block flex flex-col justify-start items-center mt-4">
              {el.content.map((li, index) => (
                <p className=" text-sm leading-loose px-4" key={index}>{li}</p>
              ))}
            </div>
            <div className=" block md:hidden flex flex-col justify-start items-center mt-4">
              <p className="text-center text-sm leading-loose ">{el.mobileContent}</p>
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
