"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function SkillCard({
  name,
  level,
  icon: Icon,
  index
}: {
  name: string;
  level: number;
  icon: LucideIcon;
  index: number;
}) {
  return (
    <motion.article
      className="skill-card"
      initial={{ opacity: 0, y: 54, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.045, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
    >
      <div className="skill-icon">
        <Icon size={22} />
      </div>
      <div>
        <h3>{name}</h3>
        <p>{level}% proficiency</p>
      </div>
      <div className="skill-meter">
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ delay: 0.22 + index * 0.035, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.article>
  );
}
