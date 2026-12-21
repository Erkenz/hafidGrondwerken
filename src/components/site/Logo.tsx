import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/logo.png";

export default function Logo() {
  return (
    <Link className="logo" href="/" aria-label="HB 3D Profileerwerken, home">
      <Image src={logo} alt="HB 3D Profileerwerken" priority />
    </Link>
  );
}
