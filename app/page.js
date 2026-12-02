import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import TechMarquee from "../components/ui/TechMarquee";
import Services from "../components/home/Services";
import Portfolio from "../components/home/Portfolio";
import BentoFeatures from "../components/home/BentoFeatures";
import Process from "../components/home/Process";
import Pricing from "../components/home/Pricing";
import Contact from "../components/home/Contact";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechMarquee />
        <Services />
        <Portfolio />
        <BentoFeatures />
        <Process />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
