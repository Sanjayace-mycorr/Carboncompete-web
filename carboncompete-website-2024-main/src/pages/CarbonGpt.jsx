import { Hero } from "../components/Hero";

// import Features from '../components/Features'
// import WhyChooseUs from '../components/WhyChooseUs'
// import Product from '../components/Product'

import Subscribe from "../components/Subscribe";
import Contribution from "../components/Contribution";
// import MarqueeComponent from '../components/MarqueeComponent'
// import AlignedGlobal from '../components/AlignedGlobal'
import "../index.css";
// import OurFeatures from '../components/OurFeatures'
import { marqueeoptions } from "../services/Marquee.services";
import MarqueeAnimation from "../components/MarqueeComponent";
// import Measures from "../components/Measures";
import Reports from "../components/Reports";
import Container from "../components/Container";
// import NetZero from "../components/NetZero";
import FinancialServices from "../components/FinancialServices";
import EmissionFactors from "../components/EmissionFactors";
import OurMission from "../components/OurMission";
import HomeFeatures from "../components/HomeFeatures";
import OurPlatform from "../components/OurPlatform";
import Partners from "../components/Partners";
import ClientArticle from "../components/ClientArticle";
import AnalyzeAdviceAdapt from "../components/AnazlyzeAdviceAdapt";
import WhyChooseUs from "../components/WhyChooseUs";
import CarbonGptHero from "../components/CarbonGpt";
// import OurVision from "../components/OurVision";

export const CarbonGpt = () => {
  return (
    <>
      <div
        style={{
          backgroundImage: `url(${"/images/Background_Color.svg"})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
        }}
      >
        <CarbonGptHero />
        <Container>
          <MarqueeAnimation
            name={"Globally Recognised"}
            data={marqueeoptions}
          />
          {/* <OurVision /> */}
          {/* <OurPlatform /> */}
          <div className="px-5 md:px-10 mt-20">
            <WhyChooseUs />
          </div>
          <Partners />
          {/* <AnalyzeAdviceAdapt /> */}
          {/* <OurMission /> */}
          {/* <HomeFeatures /> */}
          {/* <Measures /> */}
          {/* <FinancialServices /> */}
          {/* <EmissionFactors /> */}
          {/* <Reports /> */}

          {/* <NetZero /> */}
          {/* <ClientArticle/> */}
          {/* <Contribution /> */}

          {/* <Subscribe /> */}
        </Container>
        {/* <div className='px-5 md:px-10 py-10 '>
          <OurFeatures />
        </div>      
        <div className=' max-w-full flex flex-col gap-14 md:gap-28 mt-20'>

        <div className='px-5 md:px-10'>
          <AlignedGlobal />
        </div> */}

        {/* <div className='px-5 md:px-10'>
          <div className=' -z-10  absolute right-0 w-[50%] h-96 flex-shrink-0 rounded-3xl filter blur-3xl ' />
          <Product />
        </div> */}

        {/* </div> */}
      </div>
    </>
  );
};
