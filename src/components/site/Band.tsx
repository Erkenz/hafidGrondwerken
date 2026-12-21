import Link from "next/link";

export default function Band() {
  return (
    <div className="band">
      <div className="wrap">
        <h2>Een project in de planning? Bel ons gerust of laat uw gegevens achter.</h2>
        <Link className="btn" href="/contact">
          Laat uw gegevens achter
        </Link>
      </div>
    </div>
  );
}
