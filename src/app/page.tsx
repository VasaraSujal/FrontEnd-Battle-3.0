import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BentoAccordion from "@/components/BentoAccordion";
import PricingMatrix from "@/components/PricingMatrix";
import Footer from "@/components/Footer";
import LoaderOrchestrator from "@/components/LoaderOrchestrator";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import BlogCards from "@/components/BlogCards";
import CTASection from "@/components/CTASection";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      <LoaderOrchestrator />
      <Header />
      <main className="flex-1 flex flex-col">
        <Hero />
        <BentoAccordion />
        <PricingMatrix />
        <Testimonials />
        <BlogCards />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
