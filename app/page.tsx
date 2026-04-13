import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyUs from "./components/WhyUs";
import Products from "./components/Products";
import SubProducts from "./components/SubProducts";
import FatLossSection from "./components/FatLossSection";
import HowItWorks from "./components/HowItWorks";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import EmailCapture from "./components/EmailCapture";
import Footer from "./components/Footer";
import StickyCtaButton from "./components/StickyCtaButton";
import LeadPopup from "./components/LeadPopup";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pb-24 md:pb-0">
        <Hero />
        <Products />
        <SubProducts />
        <HowItWorks />
        <Benefits />
        <WhyUs />
        <About />
        <Testimonials />
        <EmailCapture />
      </main>
      <Footer />
      <StickyCtaButton />
      <LeadPopup />
    </>
  );
}
