import { cn } from "@/lib/class-names";
import type { HTMLAttributes } from "react";

type ContentRowDescriptionProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  subTitle: string;
};

export const ContentRowDescription = ({
  className,
  children,
  title,
  subTitle,
  ...props
}: ContentRowDescriptionProps) => {
  return (
    <div
      className={cn("col-span-2 sm:col-span-1 space-y-6", className)}
      {...props}
    >
      <header className="py-3 space-y-1.5 sm:space-y-3 text-center">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="text-slate-700 font-semibold">{subTitle}</p>
      </header>
      <div className="pb-6">{children}</div>
    </div>
  );
};
