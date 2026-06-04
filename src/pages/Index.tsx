import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Clients from "@/components/Clients";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StripeMarquee from "@/components/StripeMarquee";

const Index = () => {
  return (
    <main className="overflow-x-hidden bg-background">
      <Header />
      <Hero />
      <StripeMarquee />
      <Stats />
      <Services />
      <Portfolio />
      <Clients />
      <About />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;