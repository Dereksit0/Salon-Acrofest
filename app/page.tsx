import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InstallationsShowcase from "@/components/InstallationsShowcase";
import About from "@/components/About";
import Spaces from "@/components/Spaces";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import VideoTestimonials from "@/components/VideoTestimonials";
import Reviews from "@/components/Reviews";
import LocationMap from "@/components/LocationMap";
import Faq from "@/components/Faq";
import HowToBook from "@/components/HowToBook";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <InstallationsShowcase />
        <About />
        <Spaces />
        <Services />
        <Gallery />
        <VideoTestimonials />
        <Reviews />
        <LocationMap />
        <Faq />
        <HowToBook />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
