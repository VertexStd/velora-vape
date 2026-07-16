import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import SmokeParticles from "@/components/effects/SmokeParticles";
import Hero from "@/components/sections/Hero";
import Products from "@/components/sections/Products";
import ProductShowcase3D from "@/components/sections/ProductShowcase3D";
import Gallery from "@/components/sections/Gallery";
import About from "@/components/sections/About";
import Reviews from "@/components/sections/Reviews";
import Location from "@/components/sections/Location";
import Contact from "@/components/sections/Contact";
import SocialMedia from "@/components/sections/SocialMedia";

export default function Home() {
  return (
    <>
      <SmokeParticles />
      <Navbar />
      <main>
        <Hero />
        <Products />
        <ProductShowcase3D />
        <Gallery />
        <About />
        <Reviews />
        <Location />
        <Contact />
        <SocialMedia />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
