import { cn } from "@/lib/class-names";
import type { HtmlHTMLAttributes } from "react";

type HomePageArticleProps = HtmlHTMLAttributes<HTMLDivElement>;

export const HomePageArticle = ({
  className,
  children,
  ...rest
}: HomePageArticleProps) => {
  return (
    <article
      className={cn(
        "flex flex-col justify-start items-center px-8 pt-8",
        className
      )}
      {...rest}
    >
      {children}
    </article>
  );
};
