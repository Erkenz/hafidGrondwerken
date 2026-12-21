import Image from "next/image";
import type { PhotoInfo } from "@/lib/site";

/** Foto in de stijl van het ontwerp; zonder `photo` toont hij de tekst als plaatshouder. */
export default function Photo({
  photo,
  label,
  className = "",
  sizes = "(min-width: 900px) 50vw, 100vw",
  priority = false,
}: {
  photo?: PhotoInfo;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!photo) return <div className={`photo ${className}`}>{label}</div>;
  return (
    <div className={`photo has-img ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} />
    </div>
  );
}
