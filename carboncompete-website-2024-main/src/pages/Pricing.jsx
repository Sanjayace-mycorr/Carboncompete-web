import Container from "../components/Container";
import PricingCards from "../components/PricingCards";
import PricingHero from "../components/PricingHero";


export default function Pricing() {
  return (
    <Container>
        <div className="mt-[10rem]">
         <PricingHero />
         <PricingCards />
        </div>
   
    </Container>
  )
}
