import Image from "next/image";
import { isPreview } from "@/config/site";
import { images } from "@/content/images";
import { ui } from "@/content/en/ui";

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
      {image.demo && isPreview && <figcaption>{ui.demoImage}</figcaption>}
    </figure>
  );
}

/** The small picture on a card. The card's title says the same, so it has no text of its own. */
export function CardPicture({ path }: { path: string }) {
  const image = images[path];
  return image ? <Image className="card-picture" src={image.file} alt="" sizes="(min-width: 960px) 400px, calc(100vw - 40px)" /> : null;
}
