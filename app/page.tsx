import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LogoBar } from "@/components/LogoBar";
import { PainSolution } from "@/components/PainSolution";
import { BentoFeatures } from "@/components/BentoFeatures";
import { ProductScreenshot } from "@/components/ProductScreenshot";
import { SocialProof } from "@/components/SocialProof";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoBar />
        <PainSolution />
        <BentoFeatures />
        <ProductScreenshot />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
