"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

/**
 * Diamond cursor follower — pattern adopted from the reference-portfolio
 * research (Cuberto, Immersive Garden): a small rotated square trails
 * the pointer and expands over interactive elements.
 *
 * Deliberately additive and safe:
 * - The native cursor is never hidden or replaced.
 * - Only on fine pointers (mouse/trackpad), never on touch devices.
 * - Disabled entirely for prefers-reduced-motion users.
 * - Disabled in /admin (functional workspace, no decoration).
 * Purely decorative: aria-hidden, pointer-events none.
 */

function subscribeToMedia(callback: () => void) {
  const finePointer = window.matchMedia("(pointer: fine)");
  const motionOk = window.matchMedia(
    "(prefers-reduced-motion: no-preference)",
  );
  finePointer.addEventListener("change", callback);
  motionOk.addEventListener("change", callback);
  return () => {
    finePointer.removeEventListener("change", callback);
    motionOk.removeEventListener("change", callback);
  };
}

function getMediaSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  );
}

function getServerSnapshot() {
  return false;
}

export function CursorFollower() {
  const pathname = usePathname();
  const elementRef = useRef<HTMLDivElement>(null);
  const mediaOk = useSyncExternalStore(
    subscribeToMedia,
    getMediaSnapshot,
    getServerSnapshot,
  );
  const enabled = mediaOk && !pathname?.startsWith("/admin");

  useEffect(() => {
    if (!enabled) return;
    const el = elementRef.current;
    if (!el) return;

    let raf = 0;
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let scale = 1;
    let shown = false;

    const onMove = (event: MouseEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
      }
      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest?.(
          "a, button, input, textarea, select, label, [role='button']",
        ),
      );
      el.dataset.interactive = interactive ? "true" : "false";
    };

    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      const targetScale = el.dataset.interactive === "true" ? 1.9 : 1;
      scale += (targetScale - scale) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(45deg) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <div ref={elementRef} aria-hidden="true" className="cursor-follower" />;
}
