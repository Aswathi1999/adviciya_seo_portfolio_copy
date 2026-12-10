import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
};

/** Pill CTA: the fill wipes in from below on hover and the arrow travels diagonally. */
export function Button({ href, children, variant = "primary", className, external }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-500",
        variant === "primary"
          ? "bg-signal text-white hover:text-void"
          : "border border-white/25 text-white hover:border-white hover:text-void",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 translate-y-[101%] rounded-[inherit] bg-white transition-transform duration-500 ease-expo group-hover:translate-y-0"
      />
      <span className="relative">{children}</span>
      <span className="relative grid size-6 place-items-center overflow-hidden">
        <ArrowUpRight
          aria-hidden
          className="size-5 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
        />
      </span>
    </a>
  );
}
