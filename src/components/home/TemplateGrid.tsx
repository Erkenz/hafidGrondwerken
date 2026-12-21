import React from "react";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { TEMPLATES_DATA } from "@/data/templates";

export default function TemplateGrid() {
  // Visual style themes for the card previews
  const cardThemes: Record<string, {
    bg: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    buttonBg: string;
    buttonText: string;
    accentColor: string;
  }> = {
    "de-zware-machine": {
      bg: "bg-[#16191D]",
      border: "border-amber-500/40 hover:border-amber-500",
      badgeBg: "bg-amber-500/10 text-amber-400 border border-amber-500/30",
      badgeText: "Industrieel / Zwart-Geel",
      buttonBg: "bg-amber-500 hover:bg-amber-400 text-slate-950",
      buttonText: "Bekijk 'De Zware Machine' Demo",
      accentColor: "#F59E0B",
    },
    "het-lokale-familiebedrijf": {
      bg: "bg-[#1B281E]",
      border: "border-emerald-600/40 hover:border-emerald-500",
      badgeBg: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",
      badgeText: "Aardetinten / Warm & Vertrouwd",
      buttonBg: "bg-[#C86D3B] hover:bg-[#b55e2e] text-white",
      buttonText: "Bekijk 'Familiebedrijf' Demo",
      accentColor: "#C86D3B",
    },
    "modern-minimalistisch": {
      bg: "bg-[#181F2B]",
      border: "border-slate-500/40 hover:border-slate-300",
      badgeBg: "bg-white/10 text-white border border-white/20",
      badgeText: "Minimalistisch / Helder Wit",
      buttonBg: "bg-white hover:bg-slate-100 text-slate-950",
      buttonText: "Bekijk 'Minimalistisch' Demo",
      accentColor: "#FFFFFF",
    },
    "de-specialist": {
      bg: "bg-[#201815]",
      border: "border-orange-500/40 hover:border-orange-500",
      badgeBg: "bg-orange-500/10 text-orange-400 border border-orange-500/30",
      badgeText: "Conversie-Focus / Sloop & Spoed",
      buttonBg: "bg-[#EA580C] hover:bg-[#d44e08] text-white",
      buttonText: "Bekijk 'De Specialist' Demo",
      accentColor: "#EA580C",
    },
    "eco-duurzaam": {
      bg: "bg-[#11241C]",
      border: "border-teal-500/40 hover:border-teal-400",
      badgeBg: "bg-teal-500/10 text-teal-300 border border-teal-500/30",
      badgeText: "Saliegroen / Emissieloos & Sanering",
      buttonBg: "bg-emerald-700 hover:bg-emerald-600 text-white",
      buttonText: "Bekijk 'Eco & Duurzaam' Demo",
      accentColor: "#10B981",
    },
  };

  return (
    <section id="templates" className="py-16 bg-[#0E131C] text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs uppercase font-bold tracking-widest text-[#FCA311] mb-2">
            Klikbaar & Volledig Uitgewerkt
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            5 Verschillende Template Stijlen
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Klik op een van de knoppen om de live interactieve pagina van elk template te openen. Elk ontwerp heeft zijn eigen kleurenpalet, typografie en focus.
          </p>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES_DATA.map((template, index) => {
            const theme = cardThemes[template.id] || cardThemes["de-zware-machine"];
            const isLarge = index === 0 || index === 3;

            return (
              <div
                key={template.id}
                className={`rounded-xl border p-6 flex flex-col justify-between transition-all duration-200 ${theme.bg} ${theme.border} ${
                  isLarge ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="space-y-4">
                  {/* Top bar with index and style tag */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-slate-400">
                      Voorbeeld 0{index + 1}
                    </span>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded ${theme.badgeBg}`}>
                      {theme.badgeText}
                    </span>
                  </div>

                  {/* Title and subtitle */}
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {template.title}
                    </h3>
                    <p className="text-xs text-slate-300 font-medium mt-0.5">
                      {template.subtitle}
                    </p>
                  </div>

                  {/* Real-world target description */}
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {template.description}
                  </p>

                  {/* Target Audience */}
                  <div className="bg-black/30 p-3 rounded-lg border border-white/5 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Ideaal voor:
                    </span>
                    <span className="text-xs font-medium text-slate-200 block">
                      {template.targetAudience}
                    </span>
                  </div>

                  {/* 3 bullet features */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Belangrijkste functionaliteit:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {template.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#FCA311] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Prominent Action Button to Open Demo */}
                <div className="pt-6 mt-6 border-t border-white/10">
                  <Link
                    href={`/templates/${template.slug}`}
                    className={`w-full py-3 px-4 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-transform active:scale-98 shadow-sm ${theme.buttonBg}`}
                  >
                    <span>Bekijk Live Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
