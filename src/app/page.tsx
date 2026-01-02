import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedCars from "@/components/FeaturedCars";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { featuredCars } from "@/data/cars";
import { features } from "@/data/features";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <FeaturedCars cars={featuredCars} />
      <Features features={features} />
      <CTA />
      <Footer />
    </div>
  );
}
