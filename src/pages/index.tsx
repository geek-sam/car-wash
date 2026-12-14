import CleaningShowcase from "../components/sections/CleaningShowcase";
import SignatureWashes from "../components/sections/SignatureWashes";
import WhyChooseSection from "../components/sections/WhyChooseSection";
import Testimonials from "../components/sections/Testimonials";
import Philosophy from "../components/sections/Philosophy";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";
import HeroSection from "../components/sections/HeroSection";
import SmoothScroll from "../components/SmoothScroll";

const Homepage: React.FC = () => {
  return (
    <SmoothScroll>
      <main>
        <HeroSection />
        <CleaningShowcase />
        <SignatureWashes />
        <WhyChooseSection />
        <Testimonials />
        <Philosophy />
        <FAQ />
        <Contact />
      </main>
    </SmoothScroll>
  );
};

export default Homepage;
