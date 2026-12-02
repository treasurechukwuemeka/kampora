import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Explore from "@/components/Explore";
import HowItWorks from "@/components/HowItWorks";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Explore />
      <HowItWorks />
      <CallToAction />
    </main>
  );
}