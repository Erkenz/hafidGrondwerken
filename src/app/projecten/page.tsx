import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projecten",
  description: "Een selectie van recent werk van HB 3D Profileerwerken.",
};

const PROJECTS = [
  "Bedrijventerrein",
  "Woonwijk, fundering",
  "Parkeerterrein",
  "Logistiek centrum",
  "Sportterrein",
  "Wegreconstructie",
];

export default function ProjectenPage() {
  return (
    <>
      <div className="wrap phead">
        <h1>Projecten</h1>
        <p>Een selectie van recent werk.</p>
      </div>
      <div className="wrap" style={{ paddingTop: 36, paddingBottom: 70 }}>
        <div className="grid">
          {PROJECTS.map((title) => (
            <div key={title} className="pc">
              <div className="proj">{title}</div>
              <small>Voorbeeld. Vervang door foto, plaats en omvang.</small>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
