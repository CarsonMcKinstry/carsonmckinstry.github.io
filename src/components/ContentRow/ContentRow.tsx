import { cn } from "@/lib/class-names";
import type { HTMLAttributes } from "react";
import { ContentRowContent } from "./ContentRowContent";
import { ContentRowDescription } from "./ContentRowDescription";

type ContentRowProps = HTMLAttributes<HTMLDivElement>;

export const ContentRow = ({ className, ...props }: ContentRowProps) => {
  return (
    <article
      className={cn(
        "grid grid-cols-2 items-center gap-6 sm:gap-12 py-6 sm:py-16",
        className
      )}
      {...props}
    />
  );
};

export { ContentRowContent, ContentRowDescription };
