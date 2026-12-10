import Header from "../HomePage//components/Header";
import Footer from "../HomePage/components/Footer";
import ExploreFeature from "./components/ExploreFeature";
import FeaturesPhone from "./components/FeaturesPhone";
import FeaturesHeroSection from "./components/FeaturesHeroSection";
import HowItWorks from "./components/HowItWorks";
function Features() {
  return (
    <>
      <div className="w-full h-full py-5">
        <Header />
        <div className="space-y-10">
          <FeaturesHeroSection />
          <ExploreFeature />
          <FeaturesPhone />
          <HowItWorks />
          <Footer />
        </div>
      </div>
    </>
  );
}

export default Features;
