import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import Stats from "@/components/about/Stats";
import CoreValues from "@/components/about/CoreValues";
import Timeline from "@/components/about/Timeline";
import TeamSection from "@/components/about/TeamSection";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata: Metadata = {
    title: "Về Chúng Tôi - Car Showroom",
    description:
        "Tìm hiểu về Car Showroom - Showroom xe sang trọng hàng đầu Việt Nam với hơn 15 năm kinh nghiệm. Cam kết mang đến những chiếc xe chất lượng nhất.",
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <AboutHero />
            <OurStory />
            <Stats />
            <CoreValues />
            <Timeline />
            <TeamSection />
            <AboutCTA />
            <Footer />
        </div>
    );
}
