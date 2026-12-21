import Image from "next/image";
import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import logo from "../../../public/logo.png";

export default function Footer() {
  return (
    <footer>
      <div className="wrap fgrid">
        <div>
          <Image src={logo} alt={SITE.name} />
          {SITE.tagline}
        </div>
        <div>
          <h4>Menu</h4>
          <ul>
            {NAV.filter((item) => item.href !== "/").map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>{SITE.address}</li>
            <li>{SITE.hours}</li>
          </ul>
        </div>
      </div>
      <div className="fbottom">
        <span>
          © {new Date().getFullYear()} {SITE.name} · {SITE.vat}
        </span>
        <Link href="/fotobronnen">Fotobronnen</Link>
      </div>
    </footer>
  );
}
