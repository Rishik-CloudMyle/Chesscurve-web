import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import PainPoints from "@/components/sections/PainPoints";
import Solution from "@/components/sections/Solution";
import JourneyPath from "@/components/sections/JourneyPath";
import Programs from "@/components/sections/Programs";
import CountryBadges from "@/components/sections/CountryBadges";
import Faculty from "@/components/sections/Faculty";
import Ecosystem from "@/components/sections/Ecosystem";
import ComparisonTable from "@/components/sections/ComparisonTable";
import AIClassroom from "@/components/sections/AIClassroom";
import FutureCTA from "@/components/sections/FutureCTA";
import PricingPlans from "@/components/sections/PricingPlans";
import Scholarship from "@/components/sections/Scholarship";
import Testimonials from "@/components/sections/Testimonials";
import StudentPride from "@/components/sections/StudentPride";
import CSRImpact from "@/components/sections/CSRImpact";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import FooterBar from "@/components/sections/FooterBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeStrip />
        <PainPoints />
        <Solution />
        <JourneyPath />
        <Programs />
        <CountryBadges />
        <Faculty />
        <Ecosystem />
        <ComparisonTable />
        <AIClassroom />
        <FutureCTA />
        <PricingPlans />
        <MarqueeStrip dark />
        <Scholarship />
        <Testimonials />
        <StudentPride />
        <CSRImpact />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FooterBar />
      <MarqueeStrip />
    </>
  );
}
