"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { navItems } from "@/lib/site-data";

export function Header() {
  return (
    <motion.header
      className="site-header"
      initial={{ y: -42, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href="/" className="brand-mark" aria-label="RoX home">
        RoX
      </Link>
      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link href="#contact" className="header-cta">
        Hire RoX
      </Link>
    </motion.header>
  );
}
