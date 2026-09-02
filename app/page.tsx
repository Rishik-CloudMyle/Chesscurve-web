import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import PainPoints from "@/components/sections/PainPoints";
import Countdown from "@/components/sections/Countdown";
import WhyPreRegister from "@/components/sections/WhyPreRegister";
import Journey from "@/components/sections/Journey";
import Programs from "@/components/sections/Programs";
import PricingPlans from "@/components/sections/PricingPlans";
import ReserveForm from "@/components/sections/ReserveForm";
import Ecosystem from "@/components/sections/Ecosystem";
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
        <Hero />
        <MarqueeStrip />
        <PainPoints />
        <Countdown />
        <SectionSpacer />
        <WhyPreRegister />
        <SectionSpacer />
        <Journey />
        <SectionSpacer />
        <Programs />
        <SectionSpacer />
        <PricingPlans />
        <SectionSpacer />
        <ReserveForm />
        <SectionSpacer />
        <Ecosystem />
        <SectionSpacer />
        <ComparisonTable />
        <SectionSpacer />
        <AIClassroom />
        <FutureCTA />
        <OffersStrip />
        <Scholarship />
        <SectionSpacer />
        <FAQ />
        <SectionSpacer />
        <FinalCTA />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
