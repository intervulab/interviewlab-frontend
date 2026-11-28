"use client";

import { useMotionValue, useSpring, useTransform, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Hero3DShapesProps {
  className?: string;
  size?: "md" | "lg";
  interactive?: boolean;
}

/**
 * Dynamic 3D geometric centerpiece featuring a nested counter-rotating
 * wireframe tesseract, tilted orbital rings, orbiting telemetry nodes,
 * and subtle pointer-reactive 3D parallax.
 */
export function Hero3DShapes({
  className,
  size = "lg",
  interactive = true,
}: Hero3DShapesProps) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 110, damping: 22 });
  const springY = useSpring(pointerY, { stiffness: 110, damping: 22 });

  const tiltY = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const tiltX = useTransform(springY, [-0.5, 0.5], [14, -14]);

  const outerSize = size === "lg" ? 280 : 210;
  const outerHalf = outerSize / 2;
  const innerSize = size === "lg" ? 148 : 112;
  const innerHalf = innerSize / 2;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative flex items-center justify-center select-none",
        interactive ? "pointer-events-auto" : "pointer-events-none",
        className
      )}
      style={{ perspective: "1000px" }}
      aria-hidden="true"
    >
      {/* Multi-color ambient core bloom */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[var(--color-brand-500)]/25 blur-[90px]" />
      <div className="pointer-events-none absolute h-52 w-52 translate-x-10 -translate-y-8 rounded-full bg-[var(--color-cyan-400)]/22 blur-[75px]" />
      <div className="pointer-events-none absolute h-48 w-48 -translate-x-10 translate-y-8 rounded-full bg-[var(--color-magenta-400)]/18 blur-[75px]" />

      {/* Pointer-reactive 3D Rig */}
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: "preserve-3d",
        }}
        className="relative flex items-center justify-center"
      >
        {/* Outer Tilted Orbital Rings */}
        <div
          className="animate-ring-tilt-spin pointer-events-none absolute rounded-full border border-[var(--color-cyan-400)]/35 shadow-[0_0_24px_oklch(0.82_0.17_202_/_0.2)]"
          style={{
            width: `${outerSize * 1.48}px`,
            height: `${outerSize * 1.48}px`,
          }}
        />
        <div
          className="animate-ring-tilt-spin pointer-events-none absolute rounded-full border border-dashed border-[var(--color-magenta-400)]/35"
          style={{
            width: `${outerSize * 1.72}px`,
            height: `${outerSize * 1.72}px`,
            animationDirection: "reverse",
            animationDuration: "22s",
          }}
        />

        {/* Orbiting Glowing Telemetry Nodes */}
        <div className="pointer-events-none absolute">
          <div
            className="animate-orbit"
            style={{ "--orbit-radius": `${outerSize * 0.72}px`, animationDuration: "13s" } as React.CSSProperties}
          >
            <div className="h-3 w-3 rounded-full bg-[var(--color-cyan-400)] shadow-[0_0_16px_var(--color-cyan-400)]" />
          </div>
        </div>
        <div className="pointer-events-none absolute">
          <div
            className="animate-orbit"
            style={
              {
                "--orbit-radius": `${outerSize * 0.88}px`,
                animationDuration: "19s",
                animationDelay: "-6s",
              } as React.CSSProperties
            }
          >
            <div className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_14px_var(--color-accent-400)]" />
          </div>
        </div>
        <div className="pointer-events-none absolute">
          <div
            className="animate-orbit"
            style={
              {
                "--orbit-radius": `${outerSize * 0.98}px`,
                animationDuration: "25s",
                animationDelay: "-11s",
              } as React.CSSProperties
            }
          >
            <div className="h-2.5 w-2.5 rounded-full bg-[var(--color-magenta-400)] shadow-[0_0_14px_var(--color-magenta-400)]" />
          </div>
        </div>

        {/* Outer Rotating 3D Wireframe Cube */}
        <div
          className="animate-wireframe-spin relative flex items-center justify-center"
          style={{
            width: `${outerSize}px`,
            height: `${outerSize}px`,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="absolute inset-0 rounded-2xl border border-[var(--color-cyan-400)]/45 bg-[var(--color-cyan-400)]/[0.03] shadow-[inset_0_0_24px_oklch(0.82_0.17_202_/_0.12)]"
            style={{ transform: `translateZ(${outerHalf}px)` }}
          />
          <div
            className="absolute inset-0 rounded-2xl border border-[var(--color-brand-400)]/45 bg-[var(--color-brand-500)]/[0.03]"
            style={{ transform: `rotateY(180deg) translateZ(${outerHalf}px)` }}
          />
          <div
            className="absolute inset-0 rounded-2xl border border-[var(--color-magenta-400)]/40 bg-[var(--color-magenta-400)]/[0.025]"
            style={{ transform: `rotateY(-90deg) translateZ(${outerHalf}px)` }}
          />
          <div
            className="absolute inset-0 rounded-2xl border border-[var(--color-accent-400)]/40 bg-[var(--color-accent-400)]/[0.025]"
            style={{ transform: `rotateY(90deg) translateZ(${outerHalf}px)` }}
          />
          <div
            className="absolute inset-0 rounded-2xl border border-[var(--color-brand-300)]/35"
            style={{ transform: `rotateX(90deg) translateZ(${outerHalf}px)` }}
          />
          <div
            className="absolute inset-0 rounded-2xl border border-[var(--color-cyan-400)]/35"
            style={{ transform: `rotateX(-90deg) translateZ(${outerHalf}px)` }}
          />

          {/* Inner Counter-Rotating 3D Core Cube */}
          <div
            className="animate-wireframe-spin-reverse relative flex items-center justify-center"
            style={{
              width: `${innerSize}px`,
              height: `${innerSize}px`,
              transformStyle: "preserve-3d",
            }}
          >
            <div
              className="absolute inset-0 rounded-xl border-2 border-[var(--color-brand-400)]/65 bg-[var(--color-brand-500)]/10 backdrop-blur-[2px]"
              style={{ transform: `translateZ(${innerHalf}px)` }}
            />
            <div
              className="absolute inset-0 rounded-xl border-2 border-[var(--color-accent-400)]/65 bg-[var(--color-accent-500)]/10"
              style={{ transform: `rotateY(180deg) translateZ(${innerHalf}px)` }}
            />
            <div
              className="absolute inset-0 rounded-xl border-2 border-[var(--color-cyan-400)]/60"
              style={{ transform: `rotateY(-90deg) translateZ(${innerHalf}px)` }}
            />
            <div
              className="absolute inset-0 rounded-xl border-2 border-[var(--color-magenta-400)]/60"
              style={{ transform: `rotateY(90deg) translateZ(${innerHalf}px)` }}
            />
            <div
              className="absolute inset-0 rounded-xl border border-[var(--color-warning-400)]/50"
              style={{ transform: `rotateX(90deg) translateZ(${innerHalf}px)` }}
            />
            <div
              className="absolute inset-0 rounded-xl border border-[var(--color-brand-300)]/50"
              style={{ transform: `rotateX(-90deg) translateZ(${innerHalf}px)` }}
            />

            {/* Luminous Energy Sphere at Core */}
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[var(--color-cyan-400)] via-[var(--color-brand-500)] to-[var(--color-magenta-400)] shadow-[0_0_32px_oklch(0.72_0.22_268_/_0.75)]" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
