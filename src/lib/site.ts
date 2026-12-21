export const SITE = {
  name: "HB 3D Profileerwerken",
  tagline: "Nauwkeurig profileren, op de centimeter.",
  phone: "0489 47 86 80",
  phoneHref: "tel:+32489478680",
  email: "info@hb3dprofileerwerken.be",
  hours: "Ma t/m vr 07:00 tot 17:00",
  address: "Boudewijnlaan 1, 3630 Maasmechelen",
  mapsHref: "https://www.google.com/maps/search/Boudewijnlaan+1+Maasmechelen+3630",
  vat: "BTW BE 1039.452.394",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/diensten", label: "Diensten" },
  { href: "/3d-werken", label: "3D werken" },
  { href: "/machines", label: "Machines" },
  { href: "/projecten", label: "Projecten" },
  { href: "/over-ons", label: "Over ons" },
  { href: "/contact", label: "Contact" },
];

/**
 * Tijdelijke sfeerfoto's (Unsplash-licentie, en één foto van Wikimedia Commons met naamsvermelding).
 * Vervang ze door eigen foto's en werk dan /fotobronnen bij.
 */
export const PHOTOS = {
  hero: {
    src: "/images/hero-dozer.webp",
    alt: "Bulldozer die grond vlak duwt op een bouwterrein",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/679PZkuHXm0",
  },
  bulldozer: {
    src: "/images/bulldozer-cat.webp",
    alt: "Caterpillar-bulldozer met breed blad",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/QqXVYmXj8mk",
  },
  giant: {
    src: "/images/giant-met-blad.webp",
    alt: "Compacte Giant met egaliseerblad",
    credit: "MarcelX42, CC BY-SA 4.0, via Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/File:Giant_G2200E_Tele_Agritechnica_2025_(DSC07113).jpg",
  },
  gpsStatief: {
    src: "/images/gps-statief.webp",
    alt: "GPS-ontvanger op statief op een bouwterrein",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/OO4laKg2HS0",
  },
  totaalstation: {
    src: "/images/totaalstation-geel.webp",
    alt: "Robotisch totaalstation op statief",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/MK2ZSaI0W2k",
  },
  gpsStok: {
    src: "/images/gps-stok.webp",
    alt: "Landmeter met GPS-stok en controller op een werf",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/PDjpA1yeonw",
  },
  grindlaag: {
    src: "/images/grindlaag.webp",
    alt: "Doorsnede van een fundering met steenslag",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/X9ZWvNEqU-U",
  },
  asfalteren: {
    src: "/images/asfalteren.webp",
    alt: "Asfaltmachine die een nieuwe toplaag legt",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/AYak7Oq4Ejw",
  },
  grondverzet: {
    src: "/images/grondverzet-luchtfoto.webp",
    alt: "Luchtfoto van machines die grond verzetten",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/9jPJrfLTBi0",
  },
  verkaveling: {
    src: "/images/verkaveling.webp",
    alt: "Luchtfoto van een bouwrijpe verkaveling met nieuwe wegen",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/nsevmnDU7FM",
  },
  wegenwerken: {
    src: "/images/wegenwerken.webp",
    alt: "Machines voor wegenwerken op een natte weg",
    credit: "Unsplash",
    source: "https://unsplash.com/photos/d2KkAn2opOs",
  },
} as const;

export type PhotoInfo = (typeof PHOTOS)[keyof typeof PHOTOS];
