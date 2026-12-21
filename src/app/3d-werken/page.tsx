import type { Metadata } from "next";
import Link from "next/link";
import { PHOTOS } from "@/lib/site";
import Photo from "@/components/site/Photo";

export const metadata: Metadata = {
  title: "3D werken",
  description:
    "Inmeten, uitzetten en machinesturing met Trimble totaalstations en GPS. Minder tijd, minder materiaal en zekerheid vooraf.",
};

const SECTORS = [
  {
    title: "Wegen, spoor en industriebouw",
    intro: "Voor aannemers en bedrijven die een strak profiel nodig hebben.",
    items: [
      "Dakprofiel met afwateringslijnen en breeklijnen, zodat water altijd weg kan",
      "Uitzetten van straatkolken, trottoirbanden, glijbeton, drempelelementen, blokken en spoorstaven",
      "Na het plaatsen van banden of bekisting meten wij opnieuw in en maken een nieuw model. De fundering past daardoor precies",
      "Putten en leidingen ingemeten, zodat u ze na onze werken terugvindt onder de steenslag",
      "3D-plannen voor uzelf, bijvoorbeeld om met een GPS-stok te werken",
    ],
  },
  {
    title: "Land-, tuin- en bosbouw",
    intro: "Voor boeren, loonwerkers en terreineigenaren.",
    items: [
      "Uw wei of akker vooraf opgemeten: u ziet waar u moet ophogen of heuvels moet wegwerken voor betere waterafvoer",
      "Sleufsilo of betonplein met afvoergoot of kolk, zodat uw terrein altijd afwatert",
      "Container- of trayvelden aangelegd zonder onnodig verplaatsen van het toestel",
      "Bouwput voor een stal of loods met vooraf berekend uitgraafvolume",
      "Volume van uw teelaarde of zavel berekend",
      "3D-plan voor de aanleg van bassins",
    ],
  },
];

export default function DriedWerkenPage() {
  return (
    <>
      <div className="wrap phead">
        <h1>3D werken</h1>
        <p>
          Wij meten in, zetten uit en sturen onze machines met Trimble totaalstations en GPS. Voor u betekent dat minder
          tijd, minder materiaal en zekerheid vooraf.
        </p>
      </div>
      <div className="wrap" style={{ paddingTop: 40 }}>
        <div className="grid">
          <Photo photo={PHOTOS.gpsStatief} sizes="(min-width: 700px) 33vw, 100vw" />
          <Photo photo={PHOTOS.totaalstation} sizes="(min-width: 700px) 33vw, 100vw" />
          <Photo photo={PHOTOS.gpsStok} sizes="(min-width: 700px) 33vw, 100vw" />
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="grid">
            <div className="card">
              <h3>Sneller klaar</h3>
              <p>
                Wij meten de hele weg &apos;s morgens in en rijden het volledige dakprofiel zonder het toestel steeds te
                verzetten. Dat scheelt uren op de bouwplaats.
              </p>
            </div>
            <div className="card">
              <h3>Minder verlies in uw toplaag</h3>
              <p>De fundering komt op de juiste hoogte te liggen. Zo gebruikt u minder asfalt, beton of klinkers.</p>
            </div>
            <div className="card">
              <h3>Vooraf weten wat het wordt</h3>
              <p>
                U krijgt de oppervlakte en het volume vooraf berekend, zodat u de volgende laag precies kunt bestellen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid two">
            {SECTORS.map((s) => (
              <div key={s.title} className="card">
                <h3 style={{ fontSize: 25 }}>{s.title}</h3>
                <p>{s.intro}</p>
                <ul className="list">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="plan">
          <h2>Heeft u al een plan?</h2>
          <div>
            <p>
              Stuur het ons toe, ook als het van de landmeter komt of in Topcon, Leica of AutoCAD is gemaakt. Wij zetten
              het om naar machinesturing en zien vooraf welke werken er nodig zijn.
            </p>
            <p style={{ marginTop: 12 }}>
              Klopt het plan niet met wat wij op het terrein zien? Dan passen wij het ontwerp ter plaatse aan of meten
              wij een nieuw in. U houdt zo geen werk liggen.
            </p>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="mach" style={{ paddingBottom: 0 }}>
            <Photo photo={PHOTOS.asfalteren} />
            <div>
              <span className="eyebrow">Trimble SPS930</span>
              <h2>Een toestel waar u op kunt bouwen</h2>
              <p>
                Wij gebruiken de Trimble SPS930. Eén persoon kan ermee meten en uitzetten, en het werkt ook in stof en
                tussen andere machines.
              </p>
              <div className="facts" style={{ gap: "24px 32px", margin: "26px 0" }}>
                <div>
                  <b>1 seconde</b>
                  <span>hoeknauwkeurigheid</span>
                </div>
                <div>
                  <b>20 Hz</b>
                  <span>positie-update</span>
                </div>
                <div>
                  <b>2 km+</b>
                  <span>bereik reflectorloos</span>
                </div>
                <div>
                  <b>3 Hz</b>
                  <span>scannen van oppervlakken</span>
                </div>
              </div>
              <p>
                Dezelfde meting stuurt onze machines bij grondverzet, nivelleren, walsen, frezen en asfalteren. Dat
                bespaart materiaal en voorkomt dat werk opnieuw moet.
              </p>
              <div className="cta" style={{ marginTop: 28 }}>
                <Link className="btn" href="/contact">
                  Offerte aanvragen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
