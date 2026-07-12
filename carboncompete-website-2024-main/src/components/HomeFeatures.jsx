  import { canvasContent, otherContent } from "../services/HomeFeatures.services";

  export default function HomeFeatures() {
    return (
      <fieldset className=" p-10 bg-[#FEFEFD] rounded-lg flex flex-col lg:flex-row gap-10 w-full mt-20 ">
        <div className="flex-grow flex flex-col lg:w-5/12 xl:w-4/12">
          {canvasContent.map((el, index) => (
            <div
              key={index}
              style={{
                background: el.backgroundColor,
                borderColor: el.borderColor,
              }}
              className="border-2 p-5 flex flex-col gap-10 rounded-lg w-full hover:scale-105 transition-transform duration-300  flex-grow"
            >
              <div className="flex flex-col">
                <p className="text-3xl text-center font-medium">{el.title}</p>
                <img src={el.image} className="mx-auto  w-auto mt-10" />
              </div>
              <div className="hidden md:block justify-center flex flex-col mx-auto mt-[60px]">
                {el.content.map((list, index) => (
                  <p key={index} className="text-center text-lg">{list}</p>
                ))}
              </div>
              <div className="block md:hidden flex flex-col justify-start items-center align-middle mt-4 lg:mt-0">
               
                  <p className="text-center text-sm" key={index}>{el.mobileContent}</p>
             
              </div>
            </div>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-10 flex-grow lg:7/12 xl:w-8/12">
          {otherContent.map((el, index) => (
            <div
              key={index}
              className="border-2 rounded-lg  py-10 w-full hover:scale-105 transition-transform duration-300 flex flex-col justify-between"
              style={{
                background: el.backgroundColor,
                borderColor: el.borderColor,
              }}
            >
              <div className="flex flex-col gap-3 pt-4">
                <img src={el.image} className="mx-auto " />
                <p className="text-2xl text-center w-8/12 mx-auto font-medium">{el.title}</p>
              </div>
              <div className="hidden md:block flex flex-col justify-start items-center align-middle mt-4 lg:mt-0">
                {el.content.map((li, index) => (
                  <p className="text-center text-sm" key={index}>{li}</p>
                ))}
              </div>
              <div className="p-2 block md:hidden flex flex-col justify-start items-center align-middle mt-4 lg:mt-0">
               
                  <p className="text-center text-sm" key={index}>{el.mobileContent}</p>
             
              </div>
            </div>
          ))}
        </div>
      </fieldset>
    );
  }
