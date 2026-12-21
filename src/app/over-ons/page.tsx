import type { Metadata } from "next";
import { PHOTOS } from "@/lib/site";
import Band from "@/components/site/Band";
import Photo from "@/components/site/Photo";
import Stats from "@/components/site/Stats";

export const metadata: Metadata = {
  title: "Over ons",
  description: "Een vakbedrijf dat meetnauwkeurigheid combineert met ervaring op de bouwplaats.",
};

export default function OverOnsPage() {
  return (
    <>
      <div className="wrap phead">
        <h1>Over ons</h1>
        <p>Een vakbedrijf dat meetnauwkeurigheid combineert met ervaring op de bouwplaats.</p>
      </div>
      <div className="wrap" style={{ paddingTop: 48 }}>
        <div className="mach">
          <Photo photo={PHOTOS.gpsStok} />
          <div>
            <p style={{ fontSize: 20, color: "var(--ink)" }}>
              HB 3D Profileerwerken werkt voor aannemers, projectontwikkelaars en gemeenten. Wij begrijpen dat de
              planning strak is en dat de ondergrond klopt voordat de volgende partij komt.
            </p>
            <div className="card" style={{ marginTop: 28 }}>
              <h3>Waar wij voor staan</h3>
              <p>Afspraken nakomen. Eerlijk zeggen wat kan. Het terrein schoon achterlaten.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap" style={{ paddingTop: 64 }}>
        <Stats />
      </div>
      <Band />
    </>
  );
}
