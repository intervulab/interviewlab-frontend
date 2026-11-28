"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  /** Color of the glow effect */
  glowColor?: string;
  /** Intensity of the glow (0-1) */
  intensity?: number;
}

/**
 * Mouse-tracking spotlight card — gently illuminates border & surface
 * with restrained studio precision.
 */
export function GlowCard({
  children,
  className,
  glowColor = "oklch(0.65 0.25 268 / 0.24)",
  intensity = 0.9,
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 28 });

  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${springX}px ${springY}px, ${glowColor}, transparent 65%)`;
  const borderBg = useMotionTemplate`radial-gradient(260px circle at ${springX}px ${springY}px, oklch(0.82 0.17 202 / 0.72), oklch(0.72 0.22 268 / 0.5) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setHovered(true);
    handleMouseMove(e);
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] shadow-[inset_0_1px_0_0_oklch(1_0_0_/_0.04),var(--shadow-sm)] transition-colors duration-300 hover:border-[var(--color-border-default)]",
        className
      )}
    >
      {/* Surface spotlight layer */}
      <motion.div
        className="pointer-events-none absolute -inset-px z-0 rounded-2xl transition-opacity duration-300"
        style={{
          background: spotlightBg,
          opacity: hovered ? intensity : 0,
        }}
      />

      {/* Crisp 1px border spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 rounded-2xl transition-opacity duration-300"
        style={{
          background: borderBg,
          opacity: hovered ? 1 : 0,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
