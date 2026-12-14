import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import Services from "@/components/services/Services";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Coverage from "@/components/coverage/Coverage";
import BrandLogos from "@/components/Brands/BrandLogo";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <Services />
      <Coverage />
      <BrandLogos />
    </main>
  );
}
