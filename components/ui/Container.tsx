/**
 * Container institucional. Max 1440px, padding lateral 6vw.
 *
 * Acepta `as` para usar como section/article/aside/etc. sin perder tipos.
 */
import { createElement, type CSSProperties, type ReactNode } from "react";
import clsx from "clsx";

type ContainerTag = "div" | "section" | "article" | "aside" | "main" | "header" | "footer" | "nav";

interface ContainerProps {
  as?: ContainerTag;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
  id?: string;
}

export function Container({
  as = "div",
  className,
  children,
  style,
  id,
}: ContainerProps) {
  return createElement(
    as,
    { className: clsx("container-hyperion", className), style, id },
    children,
  );
}
