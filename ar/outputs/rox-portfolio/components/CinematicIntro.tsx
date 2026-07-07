"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function CinematicIntro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.85, duration: 0.35, ease: "easeInOut" }}
    >
      <motion.div
        className="intro-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="intro-logo"
        initial={{ opacity: 0, scale: 0.72, filter: "blur(12px)" }}
        animate={{ opacity: 1, scale: 1.08, filter: "blur(0px)" }}
        transition={{ delay: 0.58, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        RoX
        <span />
      </motion.div>
      <div className="intro-particles" />
    </motion.div>
  );
}
