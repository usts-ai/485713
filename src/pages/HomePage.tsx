import Header from "../components/Header";
import Hero from "../components/Hero";
import PropertiesSection from "../components/PropertiesSection";
import TourismSection from "../components/TourismSection";
import FeaturesSection from "../components/FeaturesSection";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <PropertiesSection />
        <TourismSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
