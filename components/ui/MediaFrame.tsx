import Image from "next/image";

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
}

/** Hairline-framed media block — structure from borders and whitespace, not heavy shadows. */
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
}: MediaFrameProps) {
  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden rounded-lg border border-brand-navy/10 bg-white ${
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
      {caption ? (
        <figcaption className={`mt-3 text-sm ${captionClassName}`}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
