import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import { EcosystemSection } from "@/components/EcosystemSection";
import TrustStats from "@/components/TrustStats";
import DotCloudTransition from "@/components/DotCloudTransition";
import { InteractiveTechShowcase } from "@/components/visual/InteractiveTechShowcase";
import GoalCards from "@/components/GoalCards";
import RecommendedBundles from "@/components/RecommendedBundles";
import StorePromo from "@/components/StorePromo";
import CollapsibleServices from "@/components/CollapsibleServices";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import ClaritySequence from "@/components/ClaritySequence";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import LoansSection from "@/components/LoansSection";
import Footer from "@/components/Footer";
import { useSeoSettings } from "@/hooks/useSeoSettings";

const Index = () => {
  const { data: seo } = useSeoSettings("homepage");
  return (
    <div className="min-h-screen bg-background relative">
      <Helmet>
        <title>{seo?.title || "Setupr"}</title>
        <meta name="description" content={seo?.description || "Setupr is a technology company providing modern digital services and building innovative software solutions."} />
        <link rel="canonical" href="https://setupr.com/" />
        <meta property="og:title" content={seo?.ogTitle || seo?.title || "Setupr"} />
        <meta property="og:description" content={seo?.ogDescription || seo?.description || "Setupr is a technology company providing modern digital services and building innovative software solutions."} />
        <meta name="twitter:title" content={seo?.ogTitle || seo?.title || "Setupr"} />
        <meta name="twitter:description" content={seo?.ogDescription || seo?.description || "Setupr is a technology company providing modern digital services and building innovative software solutions."} />
        <meta property="og:url" content="https://setupr.com/" />
      </Helmet>
      {/* Global background removed for section differentiation */}
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <TrustStats />
        <DotCloudTransition />
        <InteractiveTechShowcase />
        <EcosystemSection />
        <GoalCards />
        <RecommendedBundles />
        {/* Store & Loans hidden temporarily as requested */}
        {/* <StorePromo /> */}
        <CollapsibleServices />
        <HowItWorks />
        {/* <LoansSection /> */}
        <Testimonials />
        <ClaritySequence />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
