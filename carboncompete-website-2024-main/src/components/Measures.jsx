const Measures = () => {
    return (
      <div className="flex flex-col gap-8 mt-20">
        <div className="flex flex-col text-4xl font-bold items-start">
          <p>Measure, Report</p>
          <p>Decarbonize.</p>
        </div>
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex flex-col rounded-2xl bg-[#F5F5F5] px-8 py-7 justify-between lg:w-7/12">
            <div>
              <p className="rounded-lg p-2 bg-[#1F1F1F] text-white w-fit">ENTERPRISE</p>
              <div className="flex flex-col text-black text-2xl font-semibold mt-5 lg:mt-10 lg:w-fit lg:p-2 ">
              <p >Scope 1, 2 & 3 data for organizations of  </p><p>all sizes</p>
              </div>
            
            </div>
            <p className="text-xl font-semibold text-black mt-7 lg:mt-0"> product carbon footprints</p>
          </div>
 
          <img src="/images/Total_Emission_Image.svg" className="mx-auto" />
      
          
        </div>
      </div>
    );
  }
  
  export default Measures;
  