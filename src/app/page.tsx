import Link from "next/link";
import { PHOTOS, SITE } from "@/lib/site";
import Band from "@/components/site/Band";
import Photo from "@/components/site/Photo";
import Stats from "@/components/site/Stats";

export default function Home() {
  return (
    <>
      <div className="wrap hero2">
        <h1>Wij zorgen dat uw terrein klopt.</h1>
        <div className="intro">
          <p>
            Hallo, wij zijn HB 3D Profileerwerken uit Maasmechelen. Wij werken met GPS en total station, maar het
            begint altijd met een gesprek over wat u wilt bouwen.
          </p>
          <div className="cta">
            <a className="btn" href={SITE.phoneHref}>
              Bel ons gerust
            </a>
            <Link className="btn ghost" href="/contact">
              Stuur uw project door
            </Link>
          </div>
          <p className="note">Wij komen graag vrijblijvend langs om samen naar uw terrein te kijken.</p>
          <div className="chips">
            <span>Trimble GPS</span>
            <span>Total station</span>
            <span>Maasmechelen</span>
          </div>
        </div>
        <div className="stage">
          <Photo photo={PHOTOS.hero} sizes="(min-width: 1120px) 1080px, 100vw" priority />
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 32 }}>
        <Stats />
      </div>

      <section className="alt">
        <div className="wrap">
          <div className="head-row">
            <h2 className="t">
              Waarom <span className="nowrap">3D-profileren?</span>
            </h2>
            <p className="lead">
              De machine krijgt uw ontwerp als digitaal bestand. De machinist ziet op een scherm waar de grond hoger
              of lager moet.
            </p>
          </div>
          <div className="grid">
            <div className="card">
              <h3>Minder uitzetwerk</h3>
              <p>Geen houten piketten of lasers die steeds verplaatst moeten worden. Dat scheelt tijd op de bouwplaats.</p>
            </div>
            <div className="card">
              <h3>Minder materiaal</h3>
              <p>Een gelijkmatige ondergrond betekent minder zand, stabilisé of menggranulaat dat verloren gaat.</p>
            </div>
            <div className="card">
              <h3>Minder herstelwerk</h3>
              <p>Hoogtes kloppen de eerste keer. Dat voorkomt vervolgkosten voor aannemer en opdrachtgever.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head-row">
            <h2 className="t">Onze machines</h2>
            <p className="lead">Twee machines, elk voor een ander soort terrein.</p>
          </div>
          <div className="grid two">
            <div className="mcard">
              <Photo photo={PHOTOS.bulldozer} />
              <span className="tag">GPS en total station</span>
              <h3>Bulldozer D4K</h3>
              <p>Met GPS en total station voor grote vlakken en funderingen.</p>
            </div>
            <div className="mcard">
              <Photo photo={PHOTOS.giant} />
              <span className="tag">Lasergestuurd</span>
              <h3>Giant met levelbord</h3>
              <p>Lasergestuurd voor kleine ruimtes en strakke afwerking.</p>
            </div>
          </div>
          <p style={{ margin: "34px 0 0" }}>
            <Link className="btn ghost" href="/machines">
              Alles over onze machines
            </Link>
          </p>
        </div>
      </section>

      <section className="alt" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="t">Zo werken wij</h2>
          <div className="flow">
            <div>
              <h3>Ontwerp ontvangen</h3>
              <p>U levert tekeningen of een 3D-model aan. Wij controleren de hoogtes.</p>
            </div>
            <div>
              <h3>Terrein inmeten</h3>
              <p>Wij meten de huidige situatie en berekenen de hoeveelheid grond.</p>
            </div>
            <div>
              <h3>Profileren</h3>
              <p>Onze machines werken het terrein af tot het ontwerpprofiel.</p>
            </div>
            <div>
              <h3>Controle en oplevering</h3>
              <p>Wij meten na en leveren het resultaat aan u op.</p>
            </div>
          </div>
        </div>
      </section>

      <Band />
    </>
  );
}
