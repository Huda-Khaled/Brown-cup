import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Menu />
      <WhyUs />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
