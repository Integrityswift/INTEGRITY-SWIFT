import Image from "next/image";

/**
 * Official Integrity Swift logo lockup (shield + swift wing).
 * Source asset preserved unaltered at native 700x500 proportions —
 * never recoloured, redrawn or stretched. For compact navigation the
 * typographic wordmark in MainHeader is used instead.
 */
export function Logo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logo.webp"
      alt="Integrity Swift logo"
      width={700}
      height={500}
      priority={priority}
      className={className}
    />
  );
}
