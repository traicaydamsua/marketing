import type { ReactNode } from "react";

type GradientVariant = "red" | "purple" | "teal";

interface CardProps {
  title: string;
  description: string;
  icon: ReactNode;
  gradient: GradientVariant;
  learnMore?: boolean;
  className?: string;
}

const gradientWrapperStyles: Record<GradientVariant, string> = {
  red: "rounded-2xl p-[2px] bg-gradient-to-br from-red-500 to-[var(--pink)]",
  purple:
    "rounded-2xl p-[2px] bg-gradient-to-br from-[var(--purple)] to-[var(--pink)]",
  teal: "rounded-2xl p-[2px] bg-gradient-to-br from-[var(--teal)] to-[var(--blue)]",
};

const gradientBgStyles: Record<GradientVariant, string> = {
  red: "from-red-500/10 to-[var(--pink)]/10",
  purple: "from-[var(--purple)]/10 to-[var(--pink)]/10",
  teal: "from-[var(--teal)]/10 to-[var(--blue)]/10",
};

export function Card({
  title,
  description,
  icon,
  gradient,
  learnMore = false,
  className = "",
}: CardProps) {
  return (
    <div className={`${gradientWrapperStyles[gradient]} ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[calc(1rem-2px)] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div
        className={`mb-4 inline-flex rounded-xl bg-gradient-to-br p-3 ${gradientBgStyles[gradient]}`}
      >
        <div className="text-[var(--foreground)]">{icon}</div>
      </div>
      <h3 className="text-xl font-bold text-black">{title}</h3>
      <p className="mt-2 text-[var(--gray-muted)]">{description}</p>
      {learnMore && (
        <a
          href="#"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--teal)] hover:underline"
        >
          Learn More
          <span aria-hidden>→</span>
        </a>
      )}
      </div>
    </div>
  );
}
