"use client";
import { Hero } from "@/components/home/Hero";
import Footer from "@/components/layout/Footer";
import Expertise from "@/components/home/Expertise";
import PricingSection from "@/components/home/PricingSection";
import TeamSection from "@/components/home/TeamSection";
import WorkingProcessSection from "@/components/home/WorkingProcessSection";
import ClientReviewsSection from "@/components/home/ClientReviewsSection";
import Frontier from "@/components/home/Frontier";

const HomePage = () => {
  return (
    <div className="max-w-[1257px]">
      <Hero />
      <Frontier />
      <Expertise />
      <PricingSection />
      <TeamSection />
      <WorkingProcessSection />
      <ClientReviewsSection />
    </div>
  );
};

export default HomePage;
