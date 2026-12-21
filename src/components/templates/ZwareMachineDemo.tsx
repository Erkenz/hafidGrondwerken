"use client";

import React, { useState } from "react";
import { 
  Tractor, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  CheckCircle, 
  FileText, 
  HardHat, 
  Truck,
  ArrowRight
} from "lucide-react";

export default function ZwareMachineDemo() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const fleet = [
    { machine: "Caterpillar 330 Rupskraan", weight: "31.5 ton", gps: "Trimble 3D GPS", bestek: "Grote ontgravingen & dijken" },
    { machine: "Volvo L150H Wiellader", weight: "24.0 ton", gps: "Weegsysteem", bestek: "Bulkoverslag & zandverzet" },
    { machine: "Komatsu PC210 Long Reach", weight: "23.0 ton", gps: "15m Giekbereik", bestek: "Watergangen & taluds" },
    { machine: "Bell B30E Dumper (3x)", weight: "28.0 ton laadvermogen", gps: "6x6 All-terrain", bestek: "Massa grondtransport" },
  ];

  const projects = [
    { title: "Bouwrijp maken Havenuitbreiding Moerdijk", size: "140.000 m³ grondverzet", period: "2025" },
    { title: "Versterking Rivierdijk Waal", size: "85.000 ton kleiaanvoer", period: "2024" },
    { title: "Onderdoorgang N347 Fundering & Ontgraving", size: "Bouwput 12m diep", period: "2024" },
  ];

  return (
    <div className="bg-[#121417] text-slate-100 min-h-screen font-sans">
      
      {/* Heavy Machinery Top Banner */}
      <div className="bg-[#0b0d0e] border-b border-amber-500/20 py-2 px-4 text-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-slate-400">
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <HardHat className="w-3.5 h-3.5" /> VCA** Gecertificeerd Hoofdaannemer
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">ISO 9001 / CO₂-Prestatieladder Niveau 4</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:0850123456" className="text-white hover:text-amber-400 font-semibold flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-400" /> Uitvoerderslijn: 085 - 012 34 56
            </a>
          </div>
        </div>
      </div>

      {/* Contractor Header */}
      <header className="border-b border-slate-800 bg-[#16191d]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-slate-950 p-2.5 rounded font-black tracking-tighter text-xl">
              VD
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-white uppercase">
                Van Dijk <span className="text-amber-400">Infra & Grondverzet</span>
              </div>
              <div className="text-[11px] uppercase tracking-widest text-slate-400 font-bold">
                Zwaar Materieel • GPS-Gestuurd • B2B & Overheid
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#aanbesteding" 
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm uppercase px-5 py-2.5 rounded transition-colors"
            >
              Direct Bestek / Aanvraag Insturen
            </a>
          </div>
        </div>
      </header>

      {/* Industrial Hero */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-[#16191d] to-[#121417] border-b border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-block bg-amber-500/10 border border-amber-500/40 text-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded">
              Capaciteit tot 50.000 m³ per week
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-tight text-white">
              Grootschalig Grondverzet & Machineverhuur
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              Van Dijk Infra voert zware grond-, dijk- en havenwerken uit voor hoofdaannemers en overheden. Met onze 3D-GPS gestuurde rupskranen, zware wielladers en dumpers werken wij nauwkeurig op centimeterprecisie binnen strakke planningen.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#machinepark" 
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded text-sm uppercase transition-colors"
              >
                Bekijk Ons Machinepark (24+)
              </a>
              <a 
                href="#projecten" 
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded text-sm uppercase border border-slate-700 transition-colors"
              >
                Recente Referenties
              </a>
            </div>
          </div>

          {/* Quick Stats Block */}
          <div className="lg:col-span-5 bg-[#1a1d22] border-2 border-amber-500/30 p-6 rounded-lg space-y-4">
            <div className="text-amber-400 font-bold uppercase text-xs tracking-wider border-b border-slate-800 pb-2 flex items-center justify-between">
              <span>Directe Operationele Cijfers</span>
              <ShieldCheck className="w-4 h-4 text-amber-400" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#121417] p-3 rounded border border-slate-800">
                <div className="text-2xl font-black text-white">24+</div>
                <div className="text-xs text-slate-400">Zware Machines</div>
              </div>
              <div className="bg-[#121417] p-3 rounded border border-slate-800">
                <div className="text-2xl font-black text-amber-400">100%</div>
                <div className="text-xs text-slate-400">3D GPS-Gestuurd</div>
              </div>
              <div className="bg-[#121417] p-3 rounded border border-slate-800">
                <div className="text-2xl font-black text-white">35 Jaar</div>
                <div className="text-xs text-slate-400">Infra Ervaring</div>
              </div>
              <div className="bg-[#121417] p-3 rounded border border-slate-800">
                <div className="text-2xl font-black text-amber-400">VCA**</div>
                <div className="text-xs text-slate-400">Veiligheid Certificaat</div>
              </div>
            </div>

            <div className="text-xs text-slate-400 pt-2 border-t border-slate-800 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Gecertificeerde machinisten met TCVT en VCA-VOL</span>
            </div>
          </div>

        </div>
      </section>

      {/* Machinepark Fleet Table */}
      <section id="machinepark" className="py-14 px-4 max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="text-amber-400 font-bold uppercase text-xs tracking-wider">Beschikbaar voor Verhuur & Aanneemsom</div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
            Machinepark Specificaties
          </h2>
        </div>

        <div className="overflow-x-auto border border-slate-800 rounded bg-[#16191d]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0e1013] text-amber-400 font-bold uppercase text-xs border-b border-slate-800">
              <tr>
                <th className="p-3.5">Machine / Type</th>
                <th className="p-3.5">Gewicht / Inhoud</th>
                <th className="p-3.5">Besturing / Systeem</th>
                <th className="p-3.5">Typische Inzet</th>
                <th className="p-3.5 text-right">Inzet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {fleet.map((f, i) => (
                <tr key={i} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3.5 font-bold text-white flex items-center gap-2">
                    <Truck className="w-4 h-4 text-amber-400" />
                    {f.machine}
                  </td>
                  <td className="p-3.5 text-slate-300">{f.weight}</td>
                  <td className="p-3.5 text-amber-400/90 font-mono text-xs">{f.gps}</td>
                  <td className="p-3.5 text-slate-400">{f.bestek}</td>
                  <td className="p-3.5 text-right">
                    <span className="inline-block bg-emerald-950 text-emerald-300 border border-emerald-700/50 text-[10px] font-bold px-2 py-0.5 rounded">
                      Direct Beschikbaar
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recente Werken */}
      <section id="projecten" className="py-12 px-4 bg-[#16191d] border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <div className="text-amber-400 font-bold uppercase text-xs tracking-wider">Aantoonbare Ervaring</div>
            <h2 className="text-2xl font-black uppercase text-white mt-1">Uitgelichte Projecten</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((p, idx) => (
              <div key={idx} className="bg-[#121417] p-5 rounded border border-slate-800 space-y-2">
                <span className="text-xs font-mono text-amber-400 font-bold">{p.period}</span>
                <h3 className="font-bold text-white text-base">{p.title}</h3>
                <p className="text-sm text-slate-400">{p.size}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tender / Offerte Formulier */}
      <section id="aanbesteding" className="py-14 px-4 max-w-4xl mx-auto">
        <div className="bg-[#1a1d22] border border-amber-500/30 p-8 rounded-lg">
          <h2 className="text-2xl font-black uppercase text-white mb-2">
            Bestek of Aanvraag Indienen
          </h2>
          <p className="text-sm text-slate-300 mb-6">
            Heb je een bestek, RAW-calculatie of wil je materieel inhuren? Onze calculators reageren binnen 24 uur met een scherpe prijsopgave.
          </p>

          {formSubmitted ? (
            <div className="bg-emerald-900/30 border border-emerald-500 p-4 rounded text-emerald-300 text-sm">
              Bedankt voor je aanvraag. We nemen binnen 24 uur contact op met de calculatie.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-bold text-slate-400 mb-1">Bedrijfsnaam / Hoofdaannemer</label>
                  <input required placeholder="Bijv. BAM Infra / Heijmans" className="w-full bg-[#121417] border border-slate-700 p-3 rounded text-sm text-white focus:border-amber-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold text-slate-400 mb-1">Contactpersoon & Telefoon</label>
                  <input required placeholder="Dhr. J. Jansen - 06 12345678" className="w-full bg-[#121417] border border-slate-700 p-3 rounded text-sm text-white focus:border-amber-500 focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-slate-400 mb-1">Type Werk & Omvang (m³ of tonnage)</label>
                <textarea rows={3} placeholder="Bijv. 12.000 m³ ontgraven bouwput Almere, incl. afvoer en 3D-GPS profilering..." className="w-full bg-[#121417] border border-slate-700 p-3 rounded text-sm text-white focus:border-amber-500 focus:outline-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black uppercase text-sm py-3.5 rounded transition-colors">
                Verstuur Aanvraag naar Calculatie
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b0d0e] border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        Van Dijk Infra & Grondverzet BV • Havenweg 14, Moerdijk • KvK 24198271
      </footer>
    </div>
  );
}
