"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const TOPICS = [
  "3D-gestuurd profileren",
  "Fundering en straatlagen",
  "Grondverzet",
  "Machineverhuur met machinist",
  "Weet ik nog niet",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  // Nog geen mailserver gekoppeld: we openen de mailapp met een ingevuld bericht.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = [
      `Naam: ${data.get("naam")}`,
      `Telefoon: ${data.get("telefoon")}`,
      `E-mail: ${data.get("email")}`,
      `Waar gaat het om: ${data.get("onderwerp")}`,
      "",
      String(data.get("omschrijving") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      "Offerteaanvraag via de website",
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    form.reset();
  }

  return (
    <form id="offerte" onSubmit={handleSubmit}>
      <div className="two2">
        <label>
          Naam
          <input name="naam" required autoComplete="name" />
        </label>
        <label>
          Telefoon
          <input name="telefoon" type="tel" required autoComplete="tel" />
        </label>
      </div>
      <label>
        E-mail
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Waar gaat het om?
        <select name="onderwerp">
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Locatie en omvang
        <textarea name="omschrijving" rows={4} placeholder="Bijvoorbeeld: plaats en ongeveer 5.000 m²" />
      </label>
      <button className="btn" type="submit">
        Verstuur aanvraag
      </button>
      {sent && (
        <div className="ok" role="status">
          Bedankt. Wij nemen binnen één werkdag contact met u op.
        </div>
      )}
    </form>
  );
}
