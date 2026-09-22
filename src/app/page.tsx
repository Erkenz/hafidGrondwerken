import React from "react";
import Hero from "@/components/home/Hero";
import TemplateGrid from "@/components/home/TemplateGrid";
import WhyWebsiteSection from "@/components/home/WhyWebsiteSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 1. Clear, non-buzzword Hero */}
      <Hero />

      {/* 2. Direct, clickable 5 Template Designs with live demos */}
      <TemplateGrid />

      {/* 3. Practical real-world benefits for contractors */}
      <WhyWebsiteSection />
    </main>
  );
}
