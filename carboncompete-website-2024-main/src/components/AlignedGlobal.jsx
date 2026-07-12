
const AlignedGlobal = () => {
  return (
    <div className=" flex flex-col justify-center items-center gap-10">
        <div className=' text-center flex flex-col gap-1 md:gap-3'>
            <p className=' text-xl md:text-2xl font-semibold'>Aligned with global standards</p>
            <p className=''>Make compliance simple by utilising built-in alignment with global reporting standards and frameworks.</p>
        </div>
        <div className=" grid grid-cols-2 items-center md:flex md:justify-center md:gap-16">
          <div className="flex justify-center items-center">
            <img src='/images/ghg_icon.png' alt='ghg_logo'  />
          </div>
          <div className="flex justify-center items-center">
            <img src='/images/iso_logo.png' alt='iso_logo' />
          </div>
          <div className="flex justify-center items-center">
            <img src='/images/pact_logo.png' alt='pact_logo' />
          </div>
          <div className="flex justify-center items-center">
            <img src='/images/pcaf_logo.png' alt='pcaf_logo' className=" md:h-14 md:w-56"/>
          </div>
        </div>
    </div>
  )
}

export default AlignedGlobal