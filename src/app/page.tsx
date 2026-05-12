import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import OccasionCards from "@/components/home/OccasionCards";

export default function HomePage() {
  return (
    <div className="bg-dark min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <OccasionCards />
      </main>
      <Footer />
    </div>
  );
}
