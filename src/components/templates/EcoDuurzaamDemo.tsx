"use client";

import React, { useState } from "react";
import { 
  Leaf, 
  BatteryCharging, 
  ShieldCheck, 
  FileText, 
  Check, 
  Award, 
  ArrowRight,
  TrendingDown,
  Trees
} from "lucide-react";

export default function EcoDuurzaamDemo() {
  const [downloadRequested, setDownloadRequested] = useState(false);

  const pillars = [
    {
      title: "100% Emissieloos Machinepark",
      desc: "Elektrische mobiele kranen, elektrische rupsgravers en batterij-containers voor stil en uitstootvrij werk in stedelijk gebied.",
      badge: "Zero Emission",
    },
    {
      title: "Stikstofvrij Werken (Natura 2000)",
      desc: "Volledig gecertificeerde werkwijze met Aerius-calculaties voor projecten grenzend aan kwetsbare natuurgebieden.",
      badge: "Stikstofneutraal",
    },
    {
      title: "BRL 7000 Bodemsanering",
      desc: "Gecertificeerde ontgraving en afvoer van verontreinigde grond (PFAS, zware metalen, PAK) naar erkende reinigers.",
      badge: "Kwaliteitsborging",
    },
    {
      title: "Circulaire Grondbank & Granulaat",
      desc: "100% hergebruik van vrijkomende grond en menggranulaat met traceerbare milieuhygiënische verklaring.",
      badge: "Circulair",
    },
  ];

  return (
    <div className="bg-[#F6FAF7] text-[#1E3327] min-h-screen font-sans">
      
      {/* Top Banner */}
      <div className="bg-[#143826] text-emerald-100 py-2 px-4 text-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[10px]">
              Koploper Duurzaamheid
            </span>
            <span>CO₂-Prestatieladder Trede 5 • MKI-Geverifieerd Grondverzet</span>
          </div>
          <span className="text-emerald-300 font-semibold">
            Partner voor Gemeenten, Waterschappen & Groene Ontwikkelaars
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-emerald-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-[#143826]">
                GroenBodem <span className="text-emerald-700 font-light">Circulair</span>
              </div>
              <div className="text-[10px] text-emerald-800 font-medium">
                Emissieloos Grondverzet • Sanering • Grondstromen
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#tenders"
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <BatteryCharging className="w-4 h-4 text-emerald-300" />
              <span>Elektrisch Materieel Reserveren</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-[#F6FAF7] border-b border-emerald-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full text-xs font-semibold">
              <Trees className="w-3.5 h-3.5 text-emerald-700" />
              Klaar voor de Schone Lucht Akkoorden & CSRD
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-[#143826] tracking-tight leading-tight">
              Grondverzet zonder uitstoot. <br />
              <span className="text-emerald-700">Vooruitstrevend en gecertificeerd.</span>
            </h1>

            <p className="text-[#3F5B4B] text-base leading-relaxed">
              Wij helpen overheden, waterschappen en bouwers te voldoen aan de strengste milieueisen. Met een vloot van elektrische kranen, zero-emission vrachtwagens en BRL 7000 bodemsanering verlagen we de MKI-score van jouw project.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="#tenders"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-sm transition-colors flex items-center gap-2"
              >
                <span>Aanvraag voor Groene Tender</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#rapport"
                className="bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-900 font-semibold text-sm px-5 py-3 rounded-lg transition-colors flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-emerald-700" />
                <span>Download MKI Factsheet</span>
              </a>
            </div>
          </div>

          {/* Impact Stats Card */}
          <div className="lg:col-span-5 bg-white border border-emerald-200 p-6 rounded-2xl shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">Aantoonbare Prestaties</span>
              <span className="text-xs text-emerald-600 font-mono">Jaarrapport 2025</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F6FAF7] border border-emerald-100">
                <div>
                  <div className="text-2xl font-black text-emerald-800">-850 Ton</div>
                  <div className="text-xs text-[#3F5B4B]">CO₂-besparing gerealiseerd</div>
                </div>
                <TrendingDown className="w-8 h-8 text-emerald-600" />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F6FAF7] border border-emerald-100">
                <div>
                  <div className="text-2xl font-black text-emerald-800">100%</div>
                  <div className="text-xs text-[#3F5B4B]">Stikstofvrij op de bouwplaats</div>
                </div>
                <BatteryCharging className="w-8 h-8 text-emerald-600" />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#F6FAF7] border border-emerald-100">
                <div>
                  <div className="text-2xl font-black text-emerald-800">92%</div>
                  <div className="text-xs text-[#3F5B4B]">Hergebruik bodemstromen</div>
                </div>
                <Leaf className="w-8 h-8 text-emerald-600" />
              </div>
            </div>

            <div className="text-xs text-[#4F6D5C] pt-1">
              ✓ Inclusief officiële emissie-certificaten voor bestekverantwoording
            </div>
          </div>

        </div>
      </section>

      {/* 4 Pillars Grid */}
      <section className="py-14 px-4 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#143826]">Duurzaam Vakmanschap in Praktijk</h2>
          <p className="text-sm text-[#4F6D5C] mt-1">Direct inpasbaar in RAW-bestekken en EMVI-criteria.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p, idx) => (
            <div key={idx} className="bg-white border border-emerald-100 p-6 rounded-xl hover:border-emerald-400 transition-colors space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#143826]">{p.title}</h3>
                <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded border border-emerald-200">
                  {p.badge}
                </span>
              </div>
              <p className="text-xs text-[#4F6D5C] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tender Request Section */}
      <section id="tenders" className="py-14 px-4 max-w-3xl mx-auto">
        <div className="bg-white border border-emerald-200 p-8 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-[#143826] mb-2">Vraag een Duurzaamheidscalculatie Aan</h2>
          <p className="text-xs text-[#4F6D5C] mb-6">
            Wil je weten hoeveel CO₂ of MKI-kosten je bespaart met onze elektrische vloot voor jouw project? Vul hieronder je gegevens in.
          </p>

          {downloadRequested ? (
            <div className="bg-emerald-50 border border-emerald-400 p-4 rounded-lg text-emerald-900 text-sm">
              Hartelijk dank. Onze milieukundige adviseur neemt binnen 1 werkdag contact op met de berekening.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setDownloadRequested(true); }} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#234230] mb-1">Organisatie / Opdrachtgever</label>
                  <input required placeholder="Gemeente / Waterschap / Aannemer" className="w-full bg-[#F6FAF7] border border-emerald-200 p-2.5 rounded text-sm focus:outline-none focus:border-emerald-600" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#234230] mb-1">Contactpersoon & E-mail</label>
                  <input required type="email" placeholder="naam@organisatie.nl" className="w-full bg-[#F6FAF7] border border-emerald-200 p-2.5 rounded text-sm focus:outline-none focus:border-emerald-600" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#234230] mb-1">Projecttype & Locatie</label>
                <input placeholder="Bijv. Stedelijke waterberging Utrecht, binnenstad" className="w-full bg-[#F6FAF7] border border-emerald-200 p-2.5 rounded text-sm focus:outline-none focus:border-emerald-600" />
              </div>

              <button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-lg transition-colors">
                Berekening & Beschikbaarheid Aanvragen
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#143826] text-emerald-300 py-6 text-center text-xs border-t border-emerald-900">
        GroenBodem Circulair Grondverzet BV • Innovatielaan 12, Utrecht • Erkend Bodemintermediair
      </footer>

    </div>
  );
}
