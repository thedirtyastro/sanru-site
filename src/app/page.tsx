import IntroExperience from "@/components/intro/IntroExperience";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Services from "@/components/Services";
import SelectedWork from "@/components/SelectedWork";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <IntroExperience />
      <Navbar />
      <main id="main">
        <Hero />
        <Manifesto />
        <Services />
        <SelectedWork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
