import Header from "@/components/Header";
import HeroSection from "@/components/home/HeroSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import WhyTrustSection from "@/components/home/WhyTrustSection";
import DepartmentsSection from "@/components/home/DepartmentsSection";
import SpecialistsSection from "@/components/home/SpecialistsSection";
import GallerySection from "@/components/home/GallerySection";
import NewsSection from "@/components/home/NewsSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import LifeGallerySection from "@/components/home/LifeGallerySection";
import CTASection from "@/components/home/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="text-gray-800">
        <HeroSection />
        <WelcomeSection />
        <WhyTrustSection />
        <DepartmentsSection />
        <SpecialistsSection />
        <NewsSection />
        <LifeGallerySection />
        <GallerySection />
        <TestimonialSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
