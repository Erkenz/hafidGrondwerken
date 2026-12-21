import type { Metadata } from "next";
import { PHOTOS } from "@/lib/site";
import Band from "@/components/site/Band";
import Photo from "@/components/site/Photo";

export const metadata: Metadata = {
  title: "Diensten",
  description:
    "3D-gestuurd profileren, fundering en straatlagen, grondverzet en machineverhuur met machinist.",
};

const SERVICES = [
  {
    title: "3D-gestuurd profileren",
    text: "Wij werken terreinen af volgens uw digitale ontwerp, met GPS- of totaalstation-gestuurde machines.",
    items: ["Bouwterreinen en kavels", "Hellingen en taluds", "Waterafvoer en afschot"],
  },
  {
    title: "Fundering en straatlagen",
    text: "Een strakke onderlaag is de basis van elke verharding.",
    items: [
      "Zand- en menggranulaatpakketten",
      "Funderingen voor wegen en parkeerplaatsen",
      "Ondergrond voor bestrating en asfalt",
    ],
  },
  {
    title: "Grondverzet",
    text: "Ontgraven, ophogen en afvoeren, passend bij het profiel dat u nodig heeft.",
    items: ["Bouwputten en sleuven", "Grondbalans en depot", "Aanvoer van zand en granulaat"],
  },
  {
    title: "Machineverhuur met machinist",
    text: "Heeft u zelf een ontwerp maar geen machine met 3D-besturing? Wij leveren beide.",
    items: ["Rupskraan en minigraver", "Dozer met 3D-besturing"],
  },
];

export default function DienstenPage() {
  return (
    <>
      <div className="wrap phead">
        <h1>Diensten</h1>
        <p>Alles rond het nauwkeurig afwerken van de grond, van bouwput tot parkeerplaats.</p>
      </div>
      <div className="wrap" style={{ paddingTop: 40 }}>
        <div className="grid">
          <Photo photo={PHOTOS.grindlaag} sizes="(min-width: 700px) 33vw, 100vw" />
          <Photo photo={PHOTOS.asfalteren} sizes="(min-width: 700px) 33vw, 100vw" />
          <Photo photo={PHOTOS.grondverzet} sizes="(min-width: 700px) 33vw, 100vw" />
        </div>
      </div>
      <div className="wrap" style={{ paddingTop: 36, paddingBottom: 24 }}>
        {SERVICES.map((s) => (
          <div key={s.title} className="svc">
            <h3>{s.title}</h3>
            <div>
              <p>{s.text}</p>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <Band />
    </>
  );
}
