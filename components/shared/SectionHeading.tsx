import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  className?: string;
  headingClassName?: string;
}

export function SectionHeading({
  label,
  heading,
  subheading,
  align = "center",
  className,
  headingClassName,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        isCenter ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {label && (
        <span className="font-accent text-lg text-kampung-rattan tracking-wide">
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-4xl font-semibold text-kampung-wood leading-tight md:text-5xl",
          headingClassName
        )}
      >
        {heading}
      </h2>
      {subheading && (
        <p className="max-w-2xl text-kampung-ink/70 leading-relaxed text-base md:text-lg">
          {subheading}
        </p>
      )}
    </div>
  );
}
