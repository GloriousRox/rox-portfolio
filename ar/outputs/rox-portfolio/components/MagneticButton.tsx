"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type MagneticButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: MagneticButtonProps) {
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 15 });

  return (
    <motion.div style={{ x, y }} className="inline-flex">
      <Link
        href={href}
        className={`magnetic-button ${variant === "secondary" ? "magnetic-button--secondary" : ""} ${className}`}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
          y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
        }}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
        {...props}
      >
        {children}
      </Link>
    </motion.div>
  );
}
