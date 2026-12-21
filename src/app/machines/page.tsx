import type { Metadata } from "next";
import { PHOTOS } from "@/lib/site";
import Band from "@/components/site/Band";
import Photo from "@/components/site/Photo";

export const metadata: Metadata = {
  title: "Machines",
  description: "Bulldozer D4K met GPS en total station, en een compacte Giant met lasergestuurd levelbord.",
};

export default function MachinesPage() {
  return (
    <>
      <div className="wrap phead">
        <h1>Machines</h1>
        <p>Wij kiezen de machine die past bij uw terrein en de nauwkeurigheid die u nodig heeft.</p>
      </div>
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 24 }}>
        <div className="mach">
          <Photo photo={PHOTOS.bulldozer} />
          <div>
            <span className="tag">GPS en total station</span>
            <h2>Bulldozer D4K</h2>
            <p>
              Het ontwerp gaat als bestand in de machine. Het blad stuurt zelf naar de juiste hoogte, zodat de
              machinist alleen hoeft te rijden.
            </p>
            <ul>
              <li>GPS voor grote, open terreinen</li>
              <li>Total station voor extra nauwkeurigheid, bijvoorbeeld dicht bij gebouwen of waar GPS slecht werkt</li>
              <li>Geschikt voor bouwterreinen, funderingen, wegen en taluds</li>
            </ul>
          </div>
        </div>
        <div className="mach rev">
          <Photo photo={PHOTOS.giant} />
          <div>
            <span className="tag">Lasergestuurd</span>
            <h2>Giant met levelbord</h2>
            <p>
              Een compacte machine met een levelbord dat de hoogte van een laser volgt. Daardoor wordt ook op kleine
              oppervlakken heel vlak gewerkt.
            </p>
            <ul>
              <li>Past in smalle doorgangen en kleine werkvlakken</li>
              <li>Geschikt voor opritten, terreinen binnen hekken en zandbedden</li>
              <li>Strakke afwerking vlak voor bestrating of asfalt</li>
            </ul>
          </div>
        </div>
      </div>
      <Band />
    </>
  );
}
