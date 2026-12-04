import Agreement from "@/components/Agreement";
import Compare from "@/components/Compare";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Marquee from "@/components/Marquee";
import Matcher from "@/components/Matcher";
import Navbar from "@/components/Navbar";
import Personas from "@/components/Personas";
import ScrollBar from "@/components/ScrollBar";
import Streak from "@/components/Streak";

export default function Page() {
  return (
    <main className="overflow-x-clip">
      <ScrollBar />
      <div className="bg-lilac">
        <Navbar />
      </div>
      <Hero />
      <Marquee />
      <HowItWorks />
      <Personas />
      <Matcher />
      <Features />
      <Compare />
      <Agreement />
      <Streak />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
