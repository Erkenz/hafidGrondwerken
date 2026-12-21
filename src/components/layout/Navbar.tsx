"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Tractor, Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#10141D] border-b border-slate-800 text-white sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-white">
            <div className="bg-[#FCA311] text-slate-950 p-2 rounded-lg">
              <Tractor className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="leading-tight text-base font-extrabold tracking-tight">
                GrondWeb<span className="text-[#FCA311]">.nl</span>
              </span>
              <span className="text-[10px] text-slate-400 font-normal">
                Websites voor Grondverzet & Infra
              </span>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <Link href="/#templates" className="hover:text-white transition-colors font-medium">
              5 Template Voorbeelden
            </Link>
            <Link href="/#waarom" className="hover:text-white transition-colors font-medium">
              Waarom een Website?
            </Link>
            <Link href="/#contact" className="hover:text-white transition-colors font-medium">
              Contact
            </Link>
          </nav>

          {/* Contact / Action button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:0612345678"
              className="text-xs text-slate-300 hover:text-white font-medium flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#FCA311]" />
              06 - 12 34 56 78
            </a>
            <Link
              href="/#templates"
              className="bg-[#FCA311] hover:bg-[#e0900e] text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-colors"
            >
              Kies een Voorbeeld
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#141A26] border-b border-slate-800 px-4 py-4 space-y-3">
          <Link
            href="/#templates"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-200 py-1"
          >
            5 Template Voorbeelden
          </Link>
          <Link
            href="/#waarom"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-200 py-1"
          >
            Waarom een Website?
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-200 py-1"
          >
            Contact
          </Link>
          <div className="pt-2 border-t border-slate-800">
            <Link
              href="/#templates"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center bg-[#FCA311] text-slate-950 font-bold text-xs py-2.5 rounded-lg"
            >
              Bekijk 5 Voorbeelden
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
