"use client";

/**
 * PageTransition — wrapper AnimatePresence Framer Motion.
 *
 * Cuando cambia el pathname, el contenido viejo sale con opacity 0 + blur(8px)
 * + translateY(-16px), y el nuevo entra con la curva blurFade signature
 * (opacity 0 → 1, blur 10px → 0, y 20 → 0) en 1.2s easing silk.
 *
 * Scroll position se resetea al inicio de cada ruta nueva.
 * Respeta prefers-reduced-motion.
 *
 * Va dentro del SilkScroll en el RootLayout.
 */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { easings, dur } from "@/lib/motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // Reset scroll al inicio de cada cambio de ruta
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  if (reduce) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        exit={{ opacity: 0, filter: "blur(8px)", y: -16 }}
        transition={{
          duration: dur.ceremonial,
          ease: easings.silk,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
