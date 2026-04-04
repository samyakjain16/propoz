import { ReactNode } from "react";

export default function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-surface rounded-2xl border border-border shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-6 ${className}`}
    >
      {children}
    </div>
  );
}
