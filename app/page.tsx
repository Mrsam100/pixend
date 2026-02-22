import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Visual3D from "@/components/Visual3D";
import AboutUs from "@/components/AboutUs";
import RecentWork from "@/components/RecentWork";
import Services from "@/components/Services";
import Testimonial from "@/components/Testimonial";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <main>
        <Navbar />
        <Hero />
        <Visual3D />
        <AboutUs />
        <RecentWork />
        <Services />
        <Testimonial />
        <Process />
        <Pricing />
        <FAQ />
        <Footer />
      </main>
    </>
  );
}
