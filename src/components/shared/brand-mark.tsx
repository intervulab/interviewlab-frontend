import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showTag?: boolean;
}

export function BrandMark({
  href = "/",
  size = "md",
  className,
  showTag = false,
}: BrandMarkProps) {
  const dimension = size === "lg" ? 44 : size === "sm" ? 34 : 38;

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "relative shrink-0 overflow-hidden rounded-xl border border-[var(--color-cyan-400)]/35 bg-zinc-950 shadow-[0_2px_16px_oklch(0.81_0.19_172_/_0.25),0_0_0_1px_oklch(1_0_0_/_0.06)]",
          size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8.5 w-8.5" : "h-9.5 w-9.5"
        )}
      >
        <Image
          src="/logo.jpg"
          alt="InterviewLab logo"
          width={dimension}
          height={dimension}
          priority
          className="h-full w-full object-cover object-[50%_46%] scale-[1.28]"
        />
      </span>
      <span className="flex items-center gap-2">
        <span
          className={cn(
            "font-[family-name:var(--font-display)] font-bold tracking-tight text-[var(--color-text-primary)]",
            size === "lg" ? "text-xl" : size === "sm" ? "text-base" : "text-lg"
          )}
        >
          InterviewLab
        </span>
        {showTag && (
          <span className="hidden sm:inline-flex items-center rounded-md border border-[var(--color-cyan-400)]/25 bg-[var(--color-surface-2)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--color-cyan-400)]">
            AI OS
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center rounded-lg focus-visible:outline-none">
      {content}
    </Link>
  );
}
