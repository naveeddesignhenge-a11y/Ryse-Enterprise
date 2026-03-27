import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import About from "@/src/components/About";
import WhoItIsFor from "@/src/components/WhoItIsFor";
import WhyNow from "@/src/components/WhyNow";
import Transformation from "@/src/components/Transformation";
import Comparison from "@/src/components/Comparison";
import Experts from "@/src/components/Experts";
import StageExperience from "@/src/components/StageExperience";
import MediaPackage from "@/src/components/MediaPackage";
import WalkAwayWith from "@/src/components/WalkAwayWith";
import FAQ from "@/src/components/FAQ";
import FinalCTA from "@/src/components/FinalCTA";
import Footer from "@/src/components/Footer";

export default function App() {
  return (
    <main className="bg-white min-h-screen selection:bg-ryse-gold selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <WhoItIsFor />
      <WhyNow />
      <Transformation />
      <Comparison />
      <Experts />
      <StageExperience />
      <MediaPackage />
      <WalkAwayWith />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
