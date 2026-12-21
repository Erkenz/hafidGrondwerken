import type { Metadata } from "next";
import { PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fotobronnen",
  robots: { index: false },
};

export default function FotobronnenPage() {
  return (
    <>
      <div className="wrap phead">
        <h1>Fotobronnen</h1>
        <p>Overzicht van de herkomst van de foto&apos;s op deze site.</p>
      </div>
      <div className="wrap" style={{ paddingTop: 36, paddingBottom: 70 }}>
        {Object.values(PHOTOS).map((p) => (
          <div key={p.src} className="svc">
            <h3 style={{ fontSize: 19 }}>{p.alt}</h3>
            <p>
              Foto:{" "}
              <a href={p.source} target="_blank" rel="noopener noreferrer">
                {p.credit}
              </a>
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
