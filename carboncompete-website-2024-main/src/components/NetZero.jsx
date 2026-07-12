export default function NetZero() {
  return (
    <div className="flex flex-col lg:flex-row  gap-7 md:gap-10 lg:gap-16 xl:gap-20 my-8 md:my-10 lg:my-14 xl:my-20 bg-[#F5F5F5] px-4 py-6 md:px-14 md:py-8 xl:px-20 xl:py-10  mx-auto rounded-2xl">
      <div className="flex flex-col gap-7 md:gap-10 lg:gap-16 xl:gap-20 rounded-lg  justify-between w-full h-auto ">
        <div className="">
          <p className="rounded-lg p-2 bg-[#1F1F1F] text-white w-fit">
            ENTERPRISE
          </p>
          <p className="block lg:hidden text-black text-2xl font-semibold mt-10 w-full">Net-zero target setting, reduction modeling, and
            supplier engagement for 
            advanced decarbonization.</p>
           
          <div className="hidden lg:block flex flex-col text-black text-2xl font-semibold mt-10">
            <p>Net-zero target setting,</p>
            <p>reduction modeling, and</p>
            <p>supplier engagement for </p>
            <p>advanced decarbonization.</p>
          </div>
        </div>
        <div>
          <p className="text-xl font-semibold text-black">
          Decarbonization Management
          </p>
         
        </div>
      </div>
      <img src="/images/NetZero_Image.svg" className="mx-auto" />
    </div>
  );
}
