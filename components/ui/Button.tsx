import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "purple" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[var(--teal)] hover:bg-[var(--teal-dark)] text-white rounded-full font-medium",
  secondary:
    "border border-[var(--gray-border)] hover:bg-black/[0.04] text-foreground rounded-full font-medium",
  purple:
    "bg-[var(--purple)] hover:bg-[var(--purple-dark)] text-white rounded-full font-medium",
  ghost: "text-[var(--teal)] hover:underline font-medium",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 transition-colors disabled:opacity-50 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
