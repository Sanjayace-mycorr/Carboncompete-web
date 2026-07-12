

export default function FinancialServices() {
  return (
    <div className="flex flex-col md:flex-row gap-20 my-8 md:my-10 lg:my-14 xl:my-20  bg-[#F5F5F5] py-4 px-10 md:py-6 md:px-12 lg:py-8 lg:px-16 xl:py-10 xl:px-20 mx-auto rounded-2xl">
        <img src="/images/Financial_Services_Image.png" className="mx-auto  md:w-[20rem]  xl:w-[30rem]" />
    <div className="flex flex-col gap-20 rounded-lg  justify-between w-full h-auto flex-1">
      <div className="">
        <p className="rounded-lg p-2 bg-[#1F1F1F] text-white w-fit">
          ENTERPRISE
        </p>
        <p className="block lg:hidden text-black text-2xl font-semibold mt-10 w-full">Financed emissions measurement and analytics for financial services companies and their portfolio companies. </p>
        <div className="hidden lg:block flex flex-col text-black text-2xl font-semibold mt-10   ">
          <p>Financed emissions </p>
          <p>measurement and analytics for </p>
          <p>financial services companies  </p>
          <p>and their portfolio companies.</p>
        </div>
      </div>
      <div>
        <p className="text-xl font-semibold text-black">
        CarbonCompete for Financial Services Overview
        </p>
       
      </div>
    </div>
    
  </div>
  )
}
