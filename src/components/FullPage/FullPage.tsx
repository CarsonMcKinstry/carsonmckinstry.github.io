import cn from 'classnames';
import type { ReactNode } from "react";

type FullPageProps = {
  className?: string;
  children?: ReactNode;
};


export const FullPage = ({ className, children }: FullPageProps) => {
  return <div className={cn("h-dvh", className)}>{children}</div>;
};