import React from "react";
import Link from "next/link";
import { ArrowDown, Check, Phone, Layers } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-[#0C1017] text-white py-16 sm:py-20 border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Simple pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-amber-400 text-xs font-semibold mb-6 border border-slate-700">
          <span>Webdesign voor de Grond-, Weg- & Waterbouw</span>
        </div>

        {/* Clear Headline */}
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Websites voor grondwerkers en loonbedrijven die gewoon werken.
        </h1>

        {/* Honest, realistic intro */}
        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Geen wollige marketingpraatjes of vage abonnementen. Wij bouwen no-nonsense websites waarmee opdrachtgevers direct zien wat voor machines je hebt, wat je bouwt en hoe ze een offerte aanvragen.
        </p>

        {/* 3 Clear Usps */}
        <div className="mt-8 flex flex-wrap justify-center gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#FCA311] stroke-[3]" />
            <span>Direct bellen of WhatsAppen</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#FCA311] stroke-[3]" />
            <span>Machinepark & projecten helder in beeld</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#FCA311] stroke-[3]" />
            <span>Vrijblijvende offerte-aanvragen in je mailbox</span>
          </div>
        </div>

        {/* Primary Call To Action */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#templates"
            className="w-full sm:w-auto bg-[#FCA311] hover:bg-[#e29310] text-slate-950 font-bold text-sm px-7 py-3.5 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
          >
            <Layers className="w-4 h-4" />
            <span>Bekijk de 5 Verschillende Voorbeelden</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href="tel:0612345678"
            className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm px-6 py-3.5 rounded-lg border border-slate-700 transition-colors flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#FCA311]" />
            <span>Bel voor advies: 06 - 12 34 56 78</span>
          </a>
        </div>

      </div>
    </section>
  );
}
