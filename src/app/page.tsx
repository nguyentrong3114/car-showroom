import Header from "@/components/Header";
import VideoSection from "@/components/VideoSection";
import CarShowcase from "@/components/CarShowcase";
import DealersSection from "@/components/DealersSection";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <VideoSection />
      <CarShowcase />
      <DealersSection />
      <NewsSection />
      <Footer />
    </div>
  );
}
