import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Clients from "@/components/Clients";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StripeMarquee from "@/components/StripeMarquee";
import SectionDivider from "@/components/SectionDivider";
import SeoBio from "@/components/SeoBio";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const Index = () => {
  useScrollReveal();

  return (
    <main className="overflow-x-hidden bg-background">
      <Header />
      <Hero />
      <SectionDivider />
      <Portfolio />
      <StripeMarquee />
      <Stats />
      <Services />
      <Clients />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
      <SeoBio />
    </main>
  );
};

export default Index;