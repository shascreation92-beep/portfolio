import Image from "next/image";
import { images } from "@/content/images";

/** The large picture of a page. Set early when it shows before the visitor scrolls. */
export function PagePicture({ path, place, early }: { path: string; place: "side" | "wide"; early: boolean }) {
  const image = images[path];
  if (!image) return null;
  return (
    <figure className={`picture ${place}`}>
      <Image
        src={image.file}
        alt={image.alt}
        sizes={place === "side" ? "(min-width: 960px) 570px, calc(100vw - 40px)" : "(min-width: 1240px) 1200px, calc(100vw - 40px)"}
        loading={early ? "eager" : "lazy"}
        fetchPriority={early ? "high" : undefined}
      />
    </figure>
  );
}

/** The picture on a card, small on phones. The card's title says the same, so it has no text of its own. */
export function CardPicture({ path }: { path: string }) {
  const image = images[path];
  return image ? <Image className="card-picture" src={image.file} alt="" sizes="(min-width: 960px) 400px, (min-width: 641px) 50vw, 120px" /> : null;
}

/** Pictures of the mosaic: large on the first card, at the side of the wide ones, and none on the two small cards. */
export function MosaicPicture({ path, index }: { path: string; index: number }) {
  const image = images[path];
  if (!image || index === 2 || index === 3) return null;
  return (
    <Image
      className="mosaic-picture"
      src={image.file}
      alt=""
      sizes={index === 0 ? "(min-width: 960px) 590px, calc(100vw - 40px)" : "(min-width: 960px) 360px, 140px"}
    />
  );
}
