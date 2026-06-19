import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import DashboardPreview from "../components/landing/DashboardPreview";
import Features from "../components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonials from "@/components/landing/Testimonials";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default async function HomePage() {
  return (
    <main className="bg-gradient-to-b from-black via-zinc-950 to-black text-white min-h-screen">
      <Navbar />

      <Hero />

      <DashboardPreview />

      <Features />

      <HowItWorks />

      <Testimonials />

      <CTA />

      <Footer />
    </main>
  );
}