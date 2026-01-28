import Header from "@/components/Header";
import HeroSearch from "@/components/HeroSearch";
import FeaturedProperties from "@/components/FeaturedProperties";
import CitySection from "@/components/CitySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSearch />
        <FeaturedProperties />
        <CitySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
