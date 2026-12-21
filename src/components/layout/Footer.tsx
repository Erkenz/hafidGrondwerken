import React from "react";
import Link from "next/link";
import { Tractor, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#080B10] text-slate-400 py-12 border-t border-slate-800 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <div className="bg-[#FCA311] text-slate-950 p-1.5 rounded">
                <Tractor className="w-4 h-4" />
              </div>
              <span>GrondWeb.nl</span>
            </div>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              Wij maken no-nonsense websites voor grondwerk-, graaf-, sloop- en bestratingsbedrijven. Eenvoudig te beheren, snel online en gericht op het binnenhalen van echte offerte-aanvragen.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">De 5 Voorbeelden</h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/templates/de-zware-machine" className="hover:text-amber-400">
                  1. De Zware Machine (Zwart/Geel)
                </Link>
              </li>
              <li>
                <Link href="/templates/het-lokale-familiebedrijf" className="hover:text-amber-400">
                  2. Het Familiebedrijf (Aardetinten)
                </Link>
              </li>
              <li>
                <Link href="/templates/modern-minimalistisch" className="hover:text-amber-400">
                  3. Modern & Minimalistisch (Wit/Strak)
                </Link>
              </li>
              <li>
                <Link href="/templates/de-specialist" className="hover:text-amber-400">
                  4. De Specialist (Sloop & Offerte)
                </Link>
              </li>
              <li>
                <Link href="/templates/eco-duurzaam" className="hover:text-amber-400">
                  5. Eco & Duurzaam (Saliegroen)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">Contact & Vragen</h4>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FCA311]" />
                <span>06 - 12 34 56 78</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FCA311]" />
                <span>info@grondweb.nl</span>
              </p>
              <p className="text-slate-400 pt-1">
                Maandag t/m vrijdag: 08:00 - 18:00
              </p>
            </div>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-400">
          <p>© {new Date().getFullYear()} GrondWeb.nl - Alle rechten voorbehouden.</p>
          <p>Gemaakt voor de Nederlandse & Vlaamse grondwerkensector.</p>
        </div>
      </div>
    </footer>
  );
}
