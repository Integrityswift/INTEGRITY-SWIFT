import Image from "next/image";

type MediaAccent = "teal" | "purple" | "cyan";

const ACCENT_CLASSES: Record<MediaAccent, string> = {
  teal: "bg-brand-teal",
  purple: "bg-brand-purple",
  cyan: "bg-brand-cyan",
};

interface MediaFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  captionClassName?: string;
  /** e.g. "aspect-[4/5]" for portrait imagery */
  aspectClassName?: string;
  /** "cover" crops to fill the frame; "contain" preserves the full image (logo). */
  fit?: "cover" | "contain";
  priority?: boolean;
  className?: string;
  /** Offset colour block behind the frame (default teal). */
  accent?: MediaAccent;
}

/**
 * Sharp-cornered media frame with an offset purple/turquoise block behind
 * the image only — an editorial, layered treatment instead of a plain
 * rounded card. The caption sits below the offset block on the section
 * background so it never falls on the accent colour. The image itself is
 * never recoloured or distorted.
 */
export function MediaFrame({
  src,
  alt,
  width,
  height,
  caption,
  captionClassName = "text-brand-navy/70",
  aspectClassName,
  fit = "cover",
  priority = false,
  className = "",
  accent = "teal",
}: MediaFrameProps) {
  return (
    <figure className={className}>
      <div className="relative">
        <div
          aria-hidden="true"
          className={`absolute inset-0 translate-x-3 translate-y-3 ${ACCENT_CLASSES[accent]}`}
        />
        <div
          className={`relative border-2 border-brand-navy bg-white ${
            aspectClassName ?? ""
          }`}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes="(min-width: 1024px) 480px, (min-width: 640px) 80vw, 100vw"
            className={
              aspectClassName
                ? `absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`
                : "h-auto w-full"
            }
          />
        </div>
      </div>
      {caption ? (
        <figcaption className={`mt-5 text-sm ${captionClassName}`}>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
