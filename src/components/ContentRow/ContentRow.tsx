import { cn } from "@/lib/class-names";
import type { HTMLAttributes } from "react";

type ContentRowProps = HTMLAttributes<HTMLDivElement> & {
  reverse?: boolean;
};

export const ContentRow = ({
  className,
  children,
  reverse,
  ...rest
}: ContentRowProps) => {
  return (
    <div
      className={cn(
        "w-full flex flex-col items-center gap-8",
        reverse ? "lg:flex-row-reverse" : "lg:flex-row",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};
