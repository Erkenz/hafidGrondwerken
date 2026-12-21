import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Dock() {
  return (
    <div className="dock">
      <a className="btn ghost" href={SITE.phoneHref}>
        Bel nu
      </a>
      <Link className="btn" href="/contact">
        Offerte aanvragen
      </Link>
    </div>
  );
}
