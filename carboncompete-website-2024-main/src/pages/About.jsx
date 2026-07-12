
import OurTeam from '../components/OurTeam'

const About = () => {
  return (
    <div className='px-10 pt-40 bg-whitepaper-gradient'>
      <div className='grid grid-cols-6 gap-5 row-gap-8 lg:grid-cols-12 '>
        <div className='col-span-6 lg:col-span-9 flex flex-col justify-center'>
          <div className=' flex flex-col gap-5'>
            <h1 className="text-2xl text-gray-900 font-semibold md:font-normal md:text-5xl capitalize block md:hidden" >
              Achieving your carbon neutrality goals, one product at a time
            </h1>
            <h1 className="text-2xl text-gray-900 font-semibold md:font-normal md:text-5xl capitalize hidden md:block" style={{ lineHeight: '1.3' }}>
             Achieving your carbon neutrality goals,
             one product at a time
             </h1>


            <p>CarbonCompete brings innovative and critical changes in the product supply chain to support sustainability, enabling industries to drive competition and return on investment while reducing carbon emissions.</p>
          </div>
        </div>
        <div className="col-span-6 lg:col-span-3 flex justify-center items-center">
            <img src="/images/Vision.svg" alt="Vision"/>
        </div>
      </div>
      <div className='grid grid-cols-1 gap-5 row-gap-8 lg:grid-cols-2'>
        <div className='flex items-start justify-center'>
          <img src="/images/Business_model.png" alt="business_model" className=''/>
        </div>
        <div className='h-[600px] flex flex-col justify-evenly'>
          <div className='space-y-5'>
          <h3 className='text-[30px] font-normal '>Business Model</h3>
          <p>Carbon Intel is a SaaS based subscription model, Unlike licensing, a user receives access to the software by paying a subscription fee on a monthly/annual basis. The access to the subscription modules are allowed/restricted to the package bought by the customer.</p>
          </div>
          <div className='space-y-5'>
          <h3 className='text-[30px] font-normal'>Vision</h3>
          <p>A future, where consumer’s will be empowered through data to make environmentally conscious decisions via their spending habits.</p> 
          </div>
        </div>
      </div>
      <OurTeam/>
    </div>
  )
}

export default About
