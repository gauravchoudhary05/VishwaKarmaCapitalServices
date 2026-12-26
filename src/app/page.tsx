import { ConsultationForm } from "@/components/interactive/ConsultationForm";
import { EmiEstimator } from "@/components/interactive/EmiEstimator";
import { ServiceExplorer } from "@/components/interactive/ServiceExplorer";
import { AutomotiveBrands } from "@/components/sections/AutomotiveBrands";
import { BankingPartners } from "@/components/sections/BankingPartners";
import { HeroAbout } from "@/components/sections/HeroAbout";
import { HowItWorks } from "@/components/sections/HowItWorks";

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroAbout />
      <ServiceExplorer />
      <HowItWorks />
      <EmiEstimator />
      <AutomotiveBrands />
      <BankingPartners />
      <ConsultationForm />
    </main>
  );
}
