import React from "react";
import { useFadeIn } from "../hooks/useFadeIn";

interface FadeInLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  tag?: keyof React.JSX.IntrinsicElements;
}

export function FadeInLine({
  children,
  delay = 0,
  className = "",
  style,
  tag: Tag = "p",
}: FadeInLineProps) {
  const { ref, visible } = useFadeIn(delay);

  const combinedStyle: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(20px)",
    transition: "opacity 0.9s ease-in-out, transform 0.9s ease-in-out",
    ...style,
  };

  return React.createElement(
    Tag,
    {
      ref,
      className,
      style: combinedStyle,
    },
    children,
  );
}
