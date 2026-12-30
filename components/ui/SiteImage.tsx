import { MediaFrame } from "@/components/ui/MediaFrame";
import { IMAGES, type ImageKey } from "@/lib/data/images";

interface SiteImageProps {
  /** Key into lib/data/images.ts IMAGES registry. */
  image: ImageKey;
  /** Offset colour block behind the frame (default teal). */
  accent?: "teal" | "purple" | "cyan";
  /** e.g. "aspect-[4/5]" for portrait imagery. */
  aspectClassName?: string;
  captionClassName?: string;
  className?: string;
  priority?: boolean;
}

/**
 * Renders a curated site photograph (see lib/data/images.ts) through
 * MediaFrame — sharp-cornered editorial frame with offset colour block.
 * Portrait photos should pass aspectClassName="aspect-[4/5]".
 */
export function SiteImage({
  image,
  accent = "teal",
  aspectClassName,
  captionClassName,
  className,
  priority = false,
}: SiteImageProps) {
  const img = IMAGES[image];

  if (!img) {
    return null;
  }

  return (
    <MediaFrame
      src={img.src}
      alt={img.alt}
      width={img.width}
      height={img.height}
      {...(img.caption ? { caption: img.caption } : {})}
      {...(captionClassName ? { captionClassName } : {})}
      {...(aspectClassName ? { aspectClassName } : {})}
      accent={accent}
      priority={priority}
      {...(className ? { className } : {})}
    />
  );
}
