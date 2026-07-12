import { useState } from "react";
import BookADemo from "./BookADemo";


export default function PricingHero() {
  const [openDemo, setOpenDemo] = useState(false);
  return (
    <><BookADemo open={openDemo} setOpen={setOpenDemo} /><div className="mt-20">
      <div className="flex flex-col gap-2 text-xl md:text-2xl lg:text-3xl tracking-wider font-semibold text-black text-center space-x-3  capitalize">
        <p className="">Our free trial will give the user <span className="text-[#00CCC0]">to experience</span> on our cutting-edge platform designed </p>
        <p className="">to tackle environmental impacts through our AI driven automation.</p>
      </div>

      <div className='flex flex-row gap-10 items-center'>
        {/* <p className='text-[#00CCC0] text-lg underline font-semibold'>
        Login
    </p> */}
        <button onClick={() => { setOpenDemo(true); } } className='mx-auto py-2 px-5 bg-[#00CCC0] rounded-lg text-white flex gap-3 justify-between mt-10'>
        <p className="">Start free trial</p>
        <img src="/images/arrow_left_alt.svg" className="my-auto" />
        </button>
      </div>

    </div></>
  )
}
