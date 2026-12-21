"use client";

import React, { useState } from "react";
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Check, 
  Star, 
  Calendar, 
  Shield, 
  Clock, 
  ThumbsUp,
  Hammer
} from "lucide-react";

export default function FamiliebedrijfDemo() {
  const [submitted, setSubmitted] = useState(false);

  const services = [
    {
      title: "Opritten & Bestrating",
      desc: "Van gebakken klinkers tot keramische terrastegels. Wij trillen de onderbaan strak af met laser.",
      tag: "Particulier favoriet",
    },
    {
      title: "Tuin afgraven & Ophogen",
      desc: "Verwijderen van oude struiken, stronken en zand. Schoon zand of bemeste teelaarde direct geleverd.",
      tag: "Binnen 1 dag klaar",
    },
    {
      title: "Zwembad & Uitbouw Uitgraven",
      desc: "Met onze compacte minigraver (slechts 85cm breed) passen we door vrijwel iedere tuinpoort.",
      tag: "Past door poort (85cm)",
    },
    {
      title: "Riolering & Hemelwater",
      desc: "Nieuwe PVC buizen, afvoeren en infiltratiekratten ingraven tegen wateroverlast in de tuin.",
      tag: "Vaste meterprijs",
    },
  ];

  const reviews = [
    {
      name: "Familie De Bruijn (Vught)",
      text: "Dennis en Peter hebben onze oprit en achtertuin in 2 dagen volledig afgegraven en voorzien van split en klinkers. Eerlijke prijs en laten de straat bezemschoon achter!",
      project: "Oprit 65 m² + Tuin",
    },
    {
      name: "Henk & Marianne (Boxtel)",
      text: "Fijn familiebedrijf. Dennis kwam dezelfde avond nog even kijken om de situatie in te schatten voor onze zwembadkuil. Zeer tevreden over de afhandeling.",
      project: "Zwembad uitgraven",
    },
  ];

  return (
    <div className="bg-[#FAF8F5] text-[#2C2723] min-h-screen font-sans">
      
      {/* Friendly Top Header */}
      <div className="bg-[#1E3A24] text-white py-2 px-4 text-xs">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-[#C86D3B] text-white font-bold px-2 py-0.5 rounded text-[10px]">
              Al sinds 1989
            </span>
            <span>Vader & Zoon Grondwerkbedrijf • Regio Brabant</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:0612345678" className="hover:text-amber-200 font-semibold flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-300" /> Bel direct: 06 - 12 34 56 78
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header className="bg-white border-b border-[#E8E1D7] shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold tracking-tight text-[#1E3A24]">
              Van Beek <span className="text-[#C86D3B]">& Zonen</span>
            </span>
            <p className="text-xs text-[#6B5E52]">Grond- en Straatwerken • Eerlijk & Betrouwbaar</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/31612345678"
              className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs px-3.5 py-2.5 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp ons direct</span>
            </a>
            <a
              href="#aanvraag"
              className="bg-[#1E3A24] hover:bg-[#162d1c] text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-colors hidden sm:inline-block"
            >
              Gratis prijsopgave
            </a>
          </div>
        </div>
      </header>

      {/* Warm Hero */}
      <section className="py-14 px-4 bg-gradient-to-b from-[#F2ECE1] to-[#FAF8F5] border-b border-[#E8E1D7]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#D9CEBF] px-3 py-1 rounded-full text-xs font-semibold text-[#1E3A24]">
              <ThumbsUp className="w-3.5 h-3.5 text-[#C86D3B]" />
              Geen aanbetaling • Betaling pas bij tevreden oplevering
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A24] leading-tight">
              Grondwerk of bestrating nodig? <br className="hidden sm:inline" />
              <span className="text-[#C86D3B]">Wij regelen het netjes voor je.</span>
            </h1>
            
            <p className="text-[#594E44] text-base leading-relaxed">
              Zoek je een betrouwbare grondwerker voor je tuin, oprit of fundering? Wij komen altijd eerst vrijblijvend bij je kijken. Duidelijke afspraken, scherpe prijzen en we ruimen alles na afloop netjes op.
            </p>

            {/* USPs */}
            <div className="space-y-2 pt-1 text-sm text-[#423932]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#1E3A24] stroke-[3]" />
                <span>Minikraan past door de tuinpoort (85 cm breed)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#1E3A24] stroke-[3]" />
                <span>Eigen container voor afvoer van zand, puin en groen</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#1E3A24] stroke-[3]" />
                <span>Binnen 24 uur een duidelijke richtprijs zonder verrassingen</span>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#aanvraag"
                className="bg-[#C86D3B] hover:bg-[#b55e2e] text-white font-bold text-sm px-6 py-3 rounded-lg shadow-sm transition-colors"
              >
                Vraag gratis opname aan
              </a>
              <a
                href="tel:0612345678"
                className="bg-white border border-[#D9CEBF] hover:bg-[#FAF8F5] text-[#1E3A24] font-bold text-sm px-5 py-3 rounded-lg transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#C86D3B]" />
                Bel Peter direct
              </a>
            </div>
          </div>

          {/* Side Box: Over ons gezin / team */}
          <div className="md:col-span-5 bg-white border border-[#D9CEBF] p-6 rounded-xl shadow-sm space-y-4">
            <div className="border-b border-[#E8E1D7] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C86D3B]">Over ons bedrijf</span>
              <h3 className="text-lg font-bold text-[#1E3A24]">Peter & Dennis van Beek</h3>
            </div>

            <p className="text-xs text-[#6B5E52] leading-relaxed">
              &quot;Mijn vader begon in 1989 met één minigraver en een kruiwagen. Inmiddels werk ik (Dennis) alweer 12 jaar mee in de zaak. Bij ons praat je direct met de man op de kraan, geen tussenpersonen of dure kantoorpanden.&quot;
            </p>

            <div className="bg-[#FAF8F5] p-3 rounded-lg border border-[#E8E1D7] flex items-center gap-3">
              <div className="text-amber-500 flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-[#1E3A24]">4.9 / 5 (87 particuliere reviews)</span>
            </div>
          </div>

        </div>
      </section>

      {/* Diensten */}
      <section className="py-14 px-4 max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3A24]">Wat kunnen we voor je doen?</h2>
          <p className="text-sm text-[#6B5E52] mt-1">Voor particulieren en kleine aannemers in een straal van 35 km.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {services.map((s, idx) => (
            <div key={idx} className="bg-white border border-[#E8E1D7] p-5 rounded-xl hover:border-[#C86D3B] transition-colors">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-[#1E3A24] text-base">{s.title}</h3>
                <span className="text-[10px] font-semibold bg-[#FAF2EB] text-[#C86D3B] px-2 py-0.5 rounded border border-[#EBD6C7]">
                  {s.tag}
                </span>
              </div>
              <p className="text-xs text-[#6B5E52] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 px-4 bg-[#F2ECE1] border-y border-[#E8E1D7]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl font-bold text-[#1E3A24] mb-6 text-center">Wat onze buren en klanten zeggen</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-[#D9CEBF] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#1E3A24]">{r.name}</span>
                  <span className="text-[10px] text-[#C86D3B] font-bold bg-[#FAF2EB] px-2 py-0.5 rounded">{r.project}</span>
                </div>
                <p className="text-xs text-[#594E44] italic">&ldquo;{r.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Offerte Form */}
      <section id="aanvraag" className="py-14 px-4 max-w-2xl mx-auto">
        <div className="bg-white border border-[#D9CEBF] p-6 sm:p-8 rounded-xl shadow-sm">
          <h2 className="text-2xl font-bold text-[#1E3A24] mb-1">Vraag een vrijblijvende richtprijs aan</h2>
          <p className="text-xs text-[#6B5E52] mb-6">
            Vul hieronder je gegevens in en wat er moet gebeuren. Peter of Dennis belt je uiterlijk de volgende werkdag terug.
          </p>

          {submitted ? (
            <div className="bg-[#EBF7EE] border border-[#20BD5A] p-4 rounded-lg text-[#1E3A24] text-sm">
              Bedankt voor je aanvraag! We bellen je zo snel mogelijk even op om de klus door te nemen.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-[#423932] mb-1">Je naam</label>
                <input required placeholder="Bijv. Mark van der Laan" className="w-full bg-[#FAF8F5] border border-[#D9CEBF] p-2.5 rounded text-sm focus:outline-none focus:border-[#C86D3B]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#423932] mb-1">Telefoonnummer (voor snel contact)</label>
                  <input required placeholder="06 - 12345678" className="w-full bg-[#FAF8F5] border border-[#D9CEBF] p-2.5 rounded text-sm focus:outline-none focus:border-[#C86D3B]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#423932] mb-1">Woonplaats / Regio</label>
                  <input required placeholder="Bijv. Tilburg / Oisterwijk" className="w-full bg-[#FAF8F5] border border-[#D9CEBF] p-2.5 rounded text-sm focus:outline-none focus:border-[#C86D3B]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#423932] mb-1">Wat moet er gebeuren?</label>
                <textarea rows={3} placeholder="Bijv: oude oprit van 45m2 afgraven en ophogen met straatzand voor nieuwe stenen..." className="w-full bg-[#FAF8F5] border border-[#D9CEBF] p-2.5 rounded text-sm focus:outline-none focus:border-[#C86D3B]"></textarea>
              </div>

              <button type="submit" className="w-full bg-[#C86D3B] hover:bg-[#b55e2e] text-white font-bold py-3 rounded-lg transition-colors">
                Verstuur mijn aanvraag
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E3A24] text-[#C0D4C5] py-6 text-center text-xs border-t border-[#162D1C]">
        Van Beek & Zonen Grond- en Straatwerken • Molenstraat 18, Schijndel • KvK 17098234
      </footer>

    </div>
  );
}
