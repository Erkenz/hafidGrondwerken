import React from "react";
import { notFound } from "next/navigation";
import DemoHeader from "@/components/templates/DemoHeader";
import ZwareMachineDemo from "@/components/templates/ZwareMachineDemo";
import FamiliebedrijfDemo from "@/components/templates/FamiliebedrijfDemo";
import MinimalistischDemo from "@/components/templates/MinimalistischDemo";
import SpecialistDemo from "@/components/templates/SpecialistDemo";
import EcoDuurzaamDemo from "@/components/templates/EcoDuurzaamDemo";
import { TEMPLATES_DATA } from "@/data/templates";

export function generateStaticParams() {
  return TEMPLATES_DATA.map((t) => ({
    slug: t.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function TemplateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const template = TEMPLATES_DATA.find((t) => t.slug === slug);

  if (!template) {
    notFound();
  }

  const renderDemo = () => {
    switch (slug) {
      case "de-zware-machine":
        return <ZwareMachineDemo />;
      case "het-lokale-familiebedrijf":
        return <FamiliebedrijfDemo />;
      case "modern-minimalistisch":
        return <MinimalistischDemo />;
      case "de-specialist":
        return <SpecialistDemo />;
      case "eco-duurzaam":
        return <EcoDuurzaamDemo />;
      default:
        return notFound();
    }
  };

  return (
    <div className="min-h-screen">
      {/* Interactive top demo bar with instant switcher */}
      <DemoHeader
        currentSlug={slug}
        templateName={template.title}
        templateSubtitle={template.subtitle}
      />

      {/* The full real-world template */}
      <main>
        {renderDemo()}
      </main>
    </div>
  );
}
