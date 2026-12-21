import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import ContactForm from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Vertel kort wat u nodig heeft. Wij reageren binnen één werkdag.",
};

export default function ContactPage() {
  return (
    <>
      <div className="wrap phead">
        <h1>Contact</h1>
        <p>Vertel kort wat u nodig heeft. Wij reageren binnen één werkdag.</p>
      </div>
      <div className="wrap contact" style={{ paddingTop: 36, paddingBottom: 70 }}>
        <div>
          <a className="tel" href={SITE.phoneHref}>
            {SITE.phone}
          </a>
          <dl className="info">
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
            <div>
              <dt>Bereikbaar</dt>
              <dd>{SITE.hours}</dd>
            </div>
            <div>
              <dt>Adres</dt>
              <dd>
                <a href={SITE.mapsHref} target="_blank" rel="noopener noreferrer">
                  {SITE.address}
                </a>
              </dd>
            </div>
            <div>
              <dt>BTW</dt>
              <dd>{SITE.vat.replace("BTW ", "")}</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
