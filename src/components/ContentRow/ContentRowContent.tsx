import { cn } from "@/lib/class-names";
import type { HTMLAttributes } from "react";

type ContentRowContentProps = HTMLAttributes<HTMLDivElement>;

export const ContentRowContent = ({
  className,
  ...props
}: ContentRowContentProps) => {
  return (
    <div
      className={cn("col-span-2 sm:col-span-1 order-1 sm:-order-1", className)}
      {...props}
    />
  );
};
