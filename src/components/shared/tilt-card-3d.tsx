"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  glareColor?: string;
  tiltStrength?: number;
}

export function TiltCard3D({
  children,
  className,
  glareColor = "oklch(0.72 0.22 268 / 0.22)",
  tiltStrength = 7,
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 260, damping: 28 });
  const mouseYSpring = useSpring(y, { stiffness: 260, damping: 28 });

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    [`${tiltStrength}deg`, `-${tiltStrength}deg`]
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    [`-${tiltStrength}deg`, `${tiltStrength}deg`]
  );

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["10%", "90%"]);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, ${glareColor}, transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] shadow-[inset_0_1px_0_0_oklch(1_0_0_/_0.05),var(--shadow-sm)] transition-[border-color,box-shadow] duration-300",
        isHovered &&
          "border-[var(--color-border-strong)] shadow-[inset_0_1px_0_0_oklch(1_0_0_/_0.1),var(--shadow-md)]",
        className
      )}
    >
      <div className="relative z-10 h-full w-full" style={{ transform: "translateZ(14px)" }}>
        {children}
      </div>

      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: glareBg,
        }}
      />
    </motion.div>
  );
}
