import WipeHero from "../components/sections/WipeHero";
import dirtyCar from "/images/car-dirty.avif";
import cleanCar from "/images/car-clean.avif";
import { Mail, Phone } from "lucide-react";
import CleaningShowcase from "../components/sections/CleaningShowcase";
import SignatureWashes from "../components/sections/SignatureWashes";
import WhyChooseSection from "../components/sections/WhyChooseSection";
import Testimonials from "../components/sections/Testimonials";
import Philosophy from "../components/sections/Philosophy";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";
// import CarWiperHero from "../components/sections/CarWipeHero";

const Homepage: React.FC = () => {
  return (
    <>
      <main>
        <WipeHero dirtySrc={dirtyCar} cleanSrc={cleanCar} brushRadius={60}>
          <p className="absolute left-1/2 top-[9%] -translate-x-1/2 font-muddy text-lg text-[#6b4f2a] sm:text-xl">
            Never stop playing in mud.
          </p>

          <h1 className="absolute left-6 top-[12%] max-w-[12ch] font-script text-5xl leading-[1.05] text-white [text-shadow:0_2px_0_#9aa3ad,0_6px_14px_rgba(0,0,0,0.18)] sm:left-10 sm:text-7xl">
            Premium Car Wash &amp; Detailing
          </h1>

          <div className="absolute right-6 top-[12%] flex flex-col items-end gap-4 sm:right-10">
            <div className="flex items-center gap-3 rounded-full bg-slate-200/70 py-1.5 pl-4 pr-5 text-sm text-slate-600 backdrop-blur">
              Regular customers
              <span className="text-base font-medium text-slate-900">+323</span>
            </div>
            <div className="pointer-events-auto flex gap-4 text-slate-800">
              <a
                href="tel:+910000000000"
                aria-label="Call us"
                className="cursor-pointer"
              >
                <Phone size={18} />
              </a>
              <a
                href="mailto:hello@example.com"
                aria-label="Email us"
                className="cursor-pointer"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <a
            href="#book"
            className="pointer-events-auto absolute bottom-6 right-6 cursor-pointer rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 shadow-lg transition-transform hover:scale-105 sm:right-10"
          >
            Book appointment
          </a>
        </WipeHero>
        {/* <CarWiperHero /> */}
        <CleaningShowcase />
        <SignatureWashes />
        <WhyChooseSection />
        <Testimonials />
        <Philosophy />
        <FAQ />
        <Contact />
      </main>
    </>
  );
};

export default Homepage;
