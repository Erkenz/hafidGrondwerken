import React from "react";
import { Building, Users, PhoneCall, MapPin } from "lucide-react";

export default function WhyWebsiteSection() {
  const points = [
    {
      icon: Building,
      title: "1. Aannemers checken je certificaten en materieel",
      desc: "Voordat een hoofdaannemer je belt voor een onderaanneming of tender, kijken ze of je VCA-gecertificeerd bent en wat voor kranen of dumpers je hebt klaarstaan.",
    },
    {
      icon: Users,
      title: "2. Particulieren willen betrouwbaarheid zien",
      desc: "Een oprit van 60 m² of een tuin afgraven kost al snel duizenden euro's. Particulieren kiezen het bedrijf met duidelijke voor-en-na foto's en een professionele uitstraling.",
    },
    {
      icon: PhoneCall,
      title: "3. Minder tijd kwijt aan telefoontjes op de kraan",
      desc: "Via een handig offerteformulier kunnen klanten direct het aantal vierkante meters, doorgangsbreedte en foto's meesturen. Zo heb je 's avonds direct alle gegevens compleet.",
    },
    {
      icon: MapPin,
      title: "4. Gevonden worden in jouw eigen regio",
      desc: "Als iemand in jouw werkgebied zoekt op 'grondverzetbedrijf', 'minikraan huren' of 'oprit uitgraven', moet jouw telefoonnummer direct bovenaan staan.",
    },
  ];

  return (
    <section id="waarom" className="py-16 bg-[#0A0D14] text-white border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase font-bold text-[#FCA311] tracking-wider">
            In de praktijk
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
            Waarom een website ook in de grondverzetsector onmisbaar is
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Mond-tot-mondreclame blijft de basis. Maar met een duidelijke website voorkom je dat lucratieve klussen naar de buurman gaan die wél online vindbaar is.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {points.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="bg-[#121620] border border-slate-800 p-5 rounded-lg space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-slate-800 text-[#FCA311]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-white">{p.title}</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pl-10">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
