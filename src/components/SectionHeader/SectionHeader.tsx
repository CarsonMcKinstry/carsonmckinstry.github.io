import { cn } from "@/lib/class-names";
import type { HTMLAttributes } from "react";

type SectionHeaderProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  titleLevel: "h2" | "h3";
  sectionAnchor: `#${string}`;
};

export const SectionHeader = ({
  titleLevel,
  title,
  sectionAnchor,
  className,
  children,
  ...props
}: SectionHeaderProps) => {
  const TitleLevel = titleLevel;
  return (
    <header className={cn("py-6 sm:py-16 space-y-12", className)} {...props}>
      <TitleLevel className="text-center font-bold text-2xl sm:text-3xl">
        <a href={sectionAnchor}>{title}</a>
      </TitleLevel>
      <p className="text-center text-xl">{children}</p>
    </header>
  );
};
