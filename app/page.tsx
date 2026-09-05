import Navbar from "@/components/sections/Navbar";
import MobileBrandBand from "@/components/sections/MobileBrandBand";
import Hero from "@/components/sections/Hero";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import PainPoints from "@/components/sections/PainPoints";
import Countdown from "@/components/sections/Countdown";
import WhyPreRegister from "@/components/sections/WhyPreRegister";
import Programs from "@/components/sections/Programs";
import PricingPlans from "@/components/sections/PricingPlans";
import CountryBadges from "@/components/sections/CountryBadges";
import ReserveForm from "@/components/sections/ReserveForm";
import ComparisonTable from "@/components/sections/ComparisonTable";
import AIClassroom from "@/components/sections/AIClassroom";
import FutureCTA from "@/components/sections/FutureCTA";
import OffersStrip from "@/components/sections/OffersStrip";
import Scholarship from "@/components/sections/Scholarship";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Order follows Figma "Pre-Register v2" (node 5317:4431). */}
        <Hero />
        <MarqueeStrip />
        <PainPoints />
        <Countdown />
        <SectionSpacer />
        <WhyPreRegister />
        <SectionSpacer />
        <Programs />
        <SectionSpacer />
        <AIClassroom />
        <FutureCTA />
        <OffersStrip />
        <SectionSpacer />
        <PricingPlans />
        <SectionSpacer />
        <CountryBadges />
        <SectionSpacer />
        <ReserveForm />
        <SectionSpacer />
        <Scholarship />
        <SectionSpacer />
        <ComparisonTable />
        <SectionSpacer />
        <FAQ />
        <SectionSpacer />
        <FinalCTA />
        <SectionSpacer />
      </main>
      <Footer />
      <MobileBrandBand />
      <CopyRights />
    </>
  );
}
