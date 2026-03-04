import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WhoWeAre from "@/components/WhoWeAre";
import Process from "@/components/Process";
import Services from "@/components/Services";
import WhyDots from "@/components/WhyDots";
import Results from "@/components/Results";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CursorSpotlight from "@/components/CursorSpotlight";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CursorSpotlight />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <WhoWeAre />
        <Process />
        <Services />
        <WhyDots />
        <Results />
      </main>
      <Footer />
    </>
  );
}
