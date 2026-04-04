"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold";

const styles: Record<Variant, string> = {
  primary:
    "bg-primary text-white border-b-4 border-primary-dark hover:brightness-110",
  secondary:
    "bg-surface text-navy border-2 border-border hover:border-primary hover:text-primary",
  ghost: "bg-transparent text-text-secondary hover:text-navy hover:bg-muted",
  gold: "bg-gold text-white border-b-4 border-gold-dark hover:brightness-110",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  disabled = false,
  onClick,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-xl px-6 py-3 font-semibold text-base transition-all
        disabled:opacity-50 disabled:cursor-not-allowed
        ${styles[variant]} ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
