import { HeroSection } from "../components/home/HeroSection";
import { FeaturesSection } from "../components/home/FeaturesSection";
import { TrustedSection} from "../components/home/TrustedSection";
import { HowItWorksSection } from "../components/home/HowItWorksSection";
import { PricingSection } from "../components/home/PricingSection";
import { FAQSection } from "../components/home/FAQSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <TrustedSection />
      <HowItWorksSection />
      <PricingSection />
      <FAQSection />
    </>
  );
}
