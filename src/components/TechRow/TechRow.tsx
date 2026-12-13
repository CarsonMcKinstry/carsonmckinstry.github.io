import type { ReactNode } from "react";

type TechRowProps = {
  children: ReactNode;
};

export const TechRow = ({ children }: TechRowProps) => {
  return <p className="font-semibold text-slate-700">Tech used: {children}</p>;
};
