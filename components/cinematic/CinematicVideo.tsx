"use client";

/**
 * CinematicVideo — hero video full-bleed sedoso
 *
 * Corrección de v2: NO scroll-bound. El scroll-bound dependía del MP4
 * encodeado con keyframes cada 2 frames; sin video real era una mecánica
 * vacía. Más sedoso: autoplay muted loop con fade-in de 1.2s al cargar.
 *
 * Vignette top + bottom para legibilidad de texto sobreimpreso.
 * Poster fallback (que se muestra siempre al inicio y se queda si no hay video).
 */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { dur, easings } from "@/lib/motion";

interface CinematicVideoProps {
  /** Ruta del MP4. Si no existe, se queda con el poster. */
  src?: string;
  /** Ruta del poster (siempre se muestra). */
  poster: string;
  /** Alt text del poster (a11y). */
  alt?: string;
  /** Si true, dibuja vignette superior + inferior (más legibilidad). */
  vignette?: boolean;
  /** Opacidad del media (default 0.7). */
  opacity?: number;
  className?: string;
}

export function CinematicVideo({
  src,
  poster,
  alt = "",
  vignette = true,
  opacity = 0.7,
  className,
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!src) return;
    const probe = new XMLHttpRequest();
    probe.open("HEAD", src, true);
    probe.onload = () => setVideoAvailable(probe.status === 200);
    probe.onerror = () => setVideoAvailable(false);
    try {
      probe.send();
    } catch {
      setVideoAvailable(false);
    }
  }, [src]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || !videoAvailable) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      /* navegadores que bloquean autoplay: el poster cubre */
    });
    const onCanPlay = () => setLoaded(true);
    video.addEventListener("canplay", onCanPlay, { once: true });
    return () => video.removeEventListener("canplay", onCanPlay);
  }, [videoAvailable]);

  return (
    <div
      aria-hidden={alt === ""}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: "var(--color-obsidian)",
      }}
    >
      {/* Poster — siempre visible al inicio, se desvanece cuando el video carga */}
      <Image
        src={poster}
        alt={alt}
        fill
        priority
        sizes="100vw"
        style={{
          objectFit: "cover",
          opacity: videoAvailable && loaded ? 0 : opacity,
          transition: `opacity ${dur.cinematic}s cubic-bezier(${easings.cine.join(",")})`,
        }}
      />

      {/* Video — sólo si está disponible */}
      {videoAvailable && src && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: loaded ? opacity : 0,
            transition: `opacity ${dur.cinematic}s cubic-bezier(${easings.cine.join(",")})`,
          }}
        />
      )}

      {/* Vignettes top + bottom */}
      {vignette && (
        <>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: "var(--gradient-vignette-bottom)",
              pointerEvents: "none",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: "var(--gradient-vignette-top)",
              pointerEvents: "none",
              opacity: 0.6,
            }}
          />
        </>
      )}
    </div>
  );
}
