import React from "react";
import Link from "next/link";
import { ArrowLeft, Monitor, Smartphone, Check, ExternalLink } from "lucide-react";

interface DemoHeaderProps {
  currentSlug: string;
  templateName: string;
  templateSubtitle: string;
}

const TEMPLATES_LIST = [
  { slug: "de-zware-machine", title: "1. De Zware Machine", theme: "Zwart/Geel • Zwaar materieel" },
  { slug: "het-lokale-familiebedrijf", title: "2. Het Familiebedrijf", theme: "Aardetinten • Particulier" },
  { slug: "modern-minimalistisch", title: "3. Minimalistisch", theme: "Strak wit • Architectuur" },
  { slug: "de-specialist", title: "4. De Specialist", theme: "Oranje • Offerte & Sloop" },
  { slug: "eco-duurzaam", title: "5. Eco & Duurzaam", theme: "Saliegroen • Elektrisch" },
];

export default function DemoHeader({ currentSlug, templateName, templateSubtitle }: DemoHeaderProps) {
  return (
    <div className="sticky top-0 z-50 bg-[#0f172a] text-white border-b border-slate-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        
        {/* Back Link */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-amber-400 hover:text-amber-300 transition-colors bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Alle 5 Voorbeelden</span>
          </Link>
          
          <div className="hidden sm:block border-l border-slate-700 pl-3">
            <span className="text-slate-400">Huidige demo: </span>
            <strong className="text-white font-medium">{templateName}</strong>
            <span className="text-slate-400 text-xs ml-2">({templateSubtitle})</span>
          </div>
        </div>

        {/* Quick switcher buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {TEMPLATES_LIST.map((item) => {
            const isActive = item.slug === currentSlug;
            return (
              <Link
                key={item.slug}
                href={`/templates/${item.slug}`}
                className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-amber-500 text-slate-950 font-bold"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}
