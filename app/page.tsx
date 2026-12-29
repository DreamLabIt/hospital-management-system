import Header from "@/components/Header";
import HeroSection from "@/components/home/HeroSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import WhyTrustSection from "@/components/home/WhyTrustSection";
import DepartmentsSection from "@/components/home/DepartmentsSection";
import SpecialistsSection from "@/components/home/SpecialistsSection";
import NewsSection from "@/components/home/NewsSection";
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
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
