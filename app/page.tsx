import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Practices from "@/components/Practices";
import Founder from "@/components/Founder";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";

export default function Home() {
  return (
    <div className="relative">
      <Navbar />

      <main>
        <Hero />
        <Philosophy />
        <Practices />
        <Founder />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <MobileCallBar />
    </div>
  );
}
