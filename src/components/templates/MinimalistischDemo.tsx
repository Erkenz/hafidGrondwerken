"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Compass, Sliders, Layers, ChevronRight } from "lucide-react";

export default function MinimalistischDemo() {
  const [activeTab, setActiveTab] = useState(0);

  const projects = [
    {
      title: "Landgoed De Eik • Aerdenhout",
      category: "Particuliere Inrichting",
      scope: "4.200 m² terreinaanleg, lasergestuurde waterpartij & halfverharding",
      specs: "Oplevering met millimeterprecisie • 0,2% natuurlijk afschot",
    },
    {
      title: "Bedrijvencampus TechPark • Eindhoven",
      category: "Commerciële Infra",
      scope: "12.500 m² asfaltinfrastructuur, infiltratieriool & parkeerdek",
      specs: "Onderdoorgang kabels & leidingen zonder zettingen",
    },
    {
      title: "Villa W • Bilthoven",
      category: "Architectonisch Grondwerk",
      scope: "Uitgraving onderkeldering 4,5m diep met trillingsvrije damwanden",
      specs: "Gerealiseerd binnen 5 dagen direct naast monumentale bomen",
    },
  ];

  return (
    <div className="bg-white text-slate-900 min-h-screen font-sans">
      
      {/* Minimal Header */}
      <header className="border-b border-slate-200 sticky top-0 bg-white/90 backdrop-blur z-20">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold tracking-tight uppercase text-slate-950">
              VANDENBERG
            </span>
            <span className="hidden sm:inline text-xs text-slate-400 font-mono tracking-wider">
              / TERREIN & INFRA
            </span>
          </div>

          <nav className="flex items-center gap-8 text-xs uppercase tracking-widest font-semibold text-slate-600">
            <a href="#expertise" className="hover:text-black transition-colors">Expertise</a>
            <a href="#portfolio" className="hover:text-black transition-colors">Projecten</a>
            <a href="#contact" className="hover:text-black transition-colors bg-slate-950 text-white px-4 py-2 rounded-none">
              Project Bespreken
            </a>
          </nav>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="pt-20 pb-20 px-6 max-w-6xl mx-auto border-b border-slate-200">
        <div className="max-w-4xl space-y-6">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-mono">
            Lasergestuurd Grondverzet • Verharding • Civiele Werken
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-slate-950 leading-[1.08]">
            Nauwkeurigheid onder <br />
            <span className="font-bold">elk grondoppervlak.</span>
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-light leading-relaxed max-w-2xl pt-2">
            Vandenberg realiseert hoogwaardige terreininrichting, asfaltconstructies en precisie-ontgravingen. Wij werken nauw samen met architecten en projectontwikkelaars die geen genoegen nemen met concessies.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-6 text-xs uppercase tracking-wider font-mono text-slate-500">
            <span>• 3D-GPS Tolerantie &lt; 5mm</span>
            <span>• Asfalt & Waterdoorlatende Verharding</span>
            <span>• ISO 14001 Gecertificeerd</span>
          </div>
        </div>
      </section>

      {/* Expertise Grid */}
      <section id="expertise" className="py-20 px-6 max-w-6xl mx-auto border-b border-slate-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400">01 / Disciplines</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mt-1">Wat Wij Bouwen</h2>
          </div>
          <p className="text-xs text-slate-500 font-mono max-w-xs">
            Vanaf ruwe bodemanalyse tot de uiteindelijke toplaag.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border-t border-slate-950 pt-6 space-y-3">
            <span className="text-xs font-mono text-slate-400">01.01</span>
            <h3 className="text-lg font-bold text-slate-950">Bouwrijp Maken & Egalisatie</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-light">
              Lasergestuurde kilvers en dozerbakken voor exacte waterafvoer en funderingsbedden op elk gewenst peil.
            </p>
          </div>

          <div className="border-t border-slate-950 pt-6 space-y-3">
            <span className="text-xs font-mono text-slate-400">01.02</span>
            <h3 className="text-lg font-bold text-slate-950">Asfalt- & Klinkerverharding</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-light">
              Naadloos asfalt voor toegangswegen en vloeistofdichte vloeren, gecombineerd met strakke natuursteenelementen.
            </p>
          </div>

          <div className="border-t border-slate-950 pt-6 space-y-3">
            <span className="text-xs font-mono text-slate-400">01.03</span>
            <h3 className="text-lg font-bold text-slate-950">Ondergrondse Waterberging</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-light">
              Duurzame infiltratievelden, wadi&apos;s en gescheiden rioolstelsels conform de strengste gemeentelijke eisen.
            </p>
          </div>
        </div>
      </section>

      {/* Selected Portfolio */}
      <section id="portfolio" className="py-20 px-6 max-w-6xl mx-auto border-b border-slate-200">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400">02 / Portfolio</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mt-1">Gerealiseerd Werk</h2>
          </div>
        </div>

        <div className="space-y-6">
          {projects.map((item, index) => (
            <div 
              key={index} 
              className="p-8 border border-slate-200 hover:border-slate-950 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-xl">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">{item.category}</span>
                <h3 className="text-xl font-bold text-slate-950">{item.title}</h3>
                <p className="text-sm text-slate-600 font-light">{item.scope}</p>
                <div className="text-xs font-mono text-slate-500 pt-1">
                  ✓ {item.specs}
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-slate-950 group cursor-pointer">
                <span>Dossier inzien</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Minimalist Contact */}
      <section id="contact" className="py-20 px-6 max-w-3xl mx-auto text-center space-y-6">
        <span className="text-xs font-mono uppercase tracking-widest text-slate-400">03 / Contact</span>
        <h2 className="text-3xl sm:text-4xl font-light text-slate-950 tracking-tight">
          Laten we uw project <span className="font-bold">voorbespreken.</span>
        </h2>
        <p className="text-slate-600 text-sm max-w-md mx-auto">
          Stuur ons een situatietekening of bestek. Wij reageren discreet en binnen 48 uur met een inhoudelijke analyse.
        </p>

        <div className="pt-4">
          <a
            href="mailto:projecten@vandenberg-infra.nl"
            className="inline-block bg-slate-950 hover:bg-slate-800 text-white font-mono text-sm px-8 py-4 transition-colors uppercase tracking-wider"
          >
            projecten@vandenberg-infra.nl
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 px-6 text-center text-xs font-mono text-slate-400">
        VANDENBERG TERREIN & INFRA • AMSTERDAM / ROTTERDAM
      </footer>

    </div>
  );
}
