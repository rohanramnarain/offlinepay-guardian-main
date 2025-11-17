import Hero from "@/components/Hero";
import RailSwitcher from "@/components/RailSwitcher";
import LiveFlowDemo from "@/components/LiveFlowDemo";
import KeyStatsBar from "@/components/KeyStatsBar";
import TwoCardExplainer from "@/components/TwoCardExplainer";
import ROICalculator from "@/components/ROICalculator";
import UseCasesExpanded from "@/components/UseCasesExpanded";
import PricingSnapshot from "@/components/PricingSnapshot";
import DevCorner from "@/components/DevCorner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <RailSwitcher />
      <LiveFlowDemo />
      <KeyStatsBar />
      <TwoCardExplainer />
      <ROICalculator />
      <UseCasesExpanded />
      <PricingSnapshot />
      <DevCorner />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
