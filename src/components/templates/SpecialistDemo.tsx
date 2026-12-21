"use client";

import React, { useState } from "react";
import { 
  AlertTriangle, 
  Phone, 
  Clock, 
  Calculator, 
  Check, 
  Zap, 
  FileCheck, 
  Flame, 
  ShieldAlert,
  ArrowRight
} from "lucide-react";

export default function SpecialistDemo() {
  const [selectedService, setSelectedService] = useState("sloop");
  const [estimatedVolume, setEstimatedVolume] = useState(150);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Simple conversion calculation
  const basePrices: Record<string, number> = {
    sloop: 28, // €28 per m3
    fundering: 65, // €65 per m1
    sanering: 45, // €45 per m2
    zuigtechniek: 85, // €85 per m3
  };

  const estimatedTotal = (basePrices[selectedService] || 30) * estimatedVolume;

  return (
    <div className="bg-[#13161C] text-slate-100 min-h-screen font-sans">
      
      {/* 24/7 Emergency Alert Bar */}
      <div className="bg-[#EA580C] text-slate-950 py-2 px-4 text-xs font-bold">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-slate-950"></span>
            </span>
            <span>24/7 SPOEDDIENST: Instortingsgevaar, Brandschade & Leidingbreuken</span>
          </div>
          <a href="tel:080075667" className="underline font-black text-sm flex items-center gap-1">
            <Phone className="w-3.5 h-3.5" /> Direct Spoedlijn: 0800 - 756 67 (Gratis)
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-slate-800 bg-[#1A1E26]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#EA580C] text-white p-2 rounded font-black text-xl">
              KS
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-white uppercase">
                Kusters <span className="text-[#EA580C]">Specialist</span>
              </div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">
                Sloopwerken • Asbestsanering • Funderingstechniek
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#calculator"
              className="bg-[#EA580C] hover:bg-[#d44e08] text-white font-bold text-xs uppercase px-4 py-2.5 rounded transition-colors flex items-center gap-1.5 shadow-md shadow-orange-600/20"
            >
              <Calculator className="w-4 h-4" />
              <span>Direct Richtprijs Berekenen</span>
            </a>
          </div>
        </div>
      </header>

      {/* High-Conversion Hero */}
      <section className="py-14 px-4 bg-gradient-to-b from-[#1A1E26] to-[#13161C] border-b border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 bg-orange-950/60 border border-orange-500/40 text-orange-400 px-3 py-1 text-xs font-bold uppercase rounded">
              <Zap className="w-3.5 h-3.5" />
              Offerte Binnen 4 Werkuren Gegarandeerd
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight uppercase">
              Complexe Sloop- & <br />
              <span className="text-[#EA580C]">Funderingswerken.</span>
            </h1>

            <p className="text-slate-300 text-base leading-relaxed">
              Geen tussenpersonen. Direct de zwaarste specialist op locatie voor totaalsloop, precisie-zaagwerk, bodemsanering en trillingsvrije stalen buispalen. Volledig gecertificeerd conform BRL & VCA-VOL.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-semibold">
              <div className="flex items-center gap-2 text-slate-200">
                <Check className="w-4 h-4 text-[#EA580C] stroke-[3]" />
                <span>SVMS-07 Veilig Slopen</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Check className="w-4 h-4 text-[#EA580C] stroke-[3]" />
                <span>Eigen Puinbreker op Locatie</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Check className="w-4 h-4 text-[#EA580C] stroke-[3]" />
                <span>SC-530 Asbestsanering</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Check className="w-4 h-4 text-[#EA580C] stroke-[3]" />
                <span>Vaste All-In Projectprijs</span>
              </div>
            </div>
          </div>

          {/* Interactive Calculator Box */}
          <div id="calculator" className="lg:col-span-6 bg-[#1A1E26] border-2 border-orange-500/40 p-6 sm:p-8 rounded-xl shadow-2xl">
            <div className="border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-white uppercase flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#EA580C]" />
                  Direct Richtprijs Calculator
                </h3>
                <p className="text-xs text-slate-400">Krijg direct een schatting van jouw project</p>
              </div>
              <span className="text-[10px] bg-orange-500/20 text-orange-400 font-bold px-2 py-1 rounded">
                Stap 1 van 2
              </span>
            </div>

            {/* Service selector */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold text-slate-300 mb-2">1. Kies type werk:</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedService("sloop")}
                    className={`p-2.5 rounded border text-left font-bold transition-all ${
                      selectedService === "sloop"
                        ? "bg-[#EA580C] text-white border-[#EA580C]"
                        : "bg-[#13161C] text-slate-300 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    Totaalsloop / Gebouwen
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedService("fundering")}
                    className={`p-2.5 rounded border text-left font-bold transition-all ${
                      selectedService === "fundering"
                        ? "bg-[#EA580C] text-white border-[#EA580C]"
                        : "bg-[#13161C] text-slate-300 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    Funderingen & Palen
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedService("sanering")}
                    className={`p-2.5 rounded border text-left font-bold transition-all ${
                      selectedService === "sanering"
                        ? "bg-[#EA580C] text-white border-[#EA580C]"
                        : "bg-[#13161C] text-slate-300 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    Asbest & Bodemsanering
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedService("zuigtechniek")}
                    className={`p-2.5 rounded border text-left font-bold transition-all ${
                      selectedService === "zuigtechniek"
                        ? "bg-[#EA580C] text-white border-[#EA580C]"
                        : "bg-[#13161C] text-slate-300 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    Grondzuigtechniek
                  </button>
                </div>
              </div>

              {/* Volume Slider */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-300 mb-1">
                  <span className="uppercase font-bold">2. Geschatte omvang:</span>
                  <span className="font-mono text-orange-400 font-bold">{estimatedVolume} {selectedService === "fundering" ? "strekkende meter" : "m³"}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="600"
                  step="10"
                  value={estimatedVolume}
                  onChange={(e) => setEstimatedVolume(Number(e.target.value))}
                  className="w-full accent-[#EA580C] cursor-pointer"
                />
              </div>

              {/* Estimated Price Output Box */}
              <div className="bg-[#13161C] p-4 rounded-lg border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase font-bold text-slate-400">Indicatieve Kosten:</div>
                  <div className="text-2xl font-black text-white font-mono">
                    ca. €{estimatedTotal.toLocaleString("nl-NL")} <span className="text-xs text-slate-400 font-normal">excl. btw</span>
                  </div>
                </div>
                <div className="text-right text-[11px] text-slate-400">
                  <span>Incl. afvoer & verwerking</span>
                </div>
              </div>

              {/* Lead Capture */}
              {leadSubmitted ? (
                <div className="bg-emerald-950 border border-emerald-500 p-3 rounded text-center text-xs text-emerald-300 font-bold">
                  ✓ Aanvraag ontvangen! Een calculator belt je binnen 4 uur met de definitieve offerte.
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setLeadSubmitted(true); }} className="flex gap-2">
                  <input
                    required
                    type="tel"
                    placeholder="Jouw telefoonnummer..."
                    className="flex-1 bg-[#13161C] border border-slate-700 px-3 py-2.5 rounded text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                  <button
                    type="submit"
                    className="bg-[#EA580C] hover:bg-[#d44e08] text-white font-bold text-xs uppercase px-4 py-2.5 rounded transition-colors whitespace-nowrap"
                  >
                    Offerte Vastleggen
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Specialties Overview */}
      <section className="py-14 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl font-black uppercase text-white mb-6">Onze 4 Kernspecialismen</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#1A1E26] p-5 rounded-lg border border-slate-800 space-y-2">
            <h3 className="font-bold text-white text-base text-orange-400">Totaalsloop</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Van bedrijfspanden en loodsen tot complete woonhuizen. 100% selectieve scheiding van bouw- en sloopafval.
            </p>
          </div>
          <div className="bg-[#1A1E26] p-5 rounded-lg border border-slate-800 space-y-2">
            <h3 className="font-bold text-white text-base text-orange-400">Funderingstechniek</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Trillingsvrije stalen buispalen op moeilijk bereikbare locaties, inpandig heien en zware funderingsherstelling.
            </p>
          </div>
          <div className="bg-[#1A1E26] p-5 rounded-lg border border-slate-800 space-y-2">
            <h3 className="font-bold text-white text-base text-orange-400">Grondzuigen</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Kabels en leidingen blootleggen zonder graafschade. Grond en grind wegzuigen uit kruipruimtes en kelders.
            </p>
          </div>
          <div className="bg-[#1A1E26] p-5 rounded-lg border border-slate-800 space-y-2">
            <h3 className="font-bold text-white text-base text-orange-400">Asbestsanering</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              SC-530 gecertificeerd voor direct verwijderen van asbestdaken, gevels en isolatie conform wetgeving.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0e1014] border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        Kusters Sloopwerken & Funderingstechniek BV • Industrieweg 99, Venlo • 24/7 Bereikbaar
      </footer>

    </div>
  );
}
