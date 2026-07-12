import { useState } from "react";
import { ourVisionService } from "../services/OurVision.services";
import StickyBox from "react-sticky-box";

export default function OurVision(){
    const [sections, setSections] = useState(
        ourVisionService.map((content, index) => ({
          ...content,
          status: index === 0 ? "active" : "inactive", // Initially set the first item to active
        }))
      );
    return(
        <StickyBox offsetTop={20} offsetBottom={20}>
        <div className="hidden lg:block  p-4 sticky top-40">
          <div className="flex items-start">
            <div className="border-l-4 border-teal-500 mr-4"></div>
            <div>
              <ul className="text-gray-700 ">
                {sections.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center cursor-pointer"
                  >
                    <div
                      className={`border-l-2 pl-2 py-2 ${
                        item.status === "active"
                          ? "border-[#00CCC0]"
                          : "border-gray-400"
                      }`}
                    >
                      <span
                        className={` ms-2 ${
                          item.status === "active"
                            ? "text-[#00CCC0]"
                            : "text-gray-400"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              
              
            </div>
          </div>
        </div>
      </StickyBox>
    )
}