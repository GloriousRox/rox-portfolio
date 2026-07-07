"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "@/components/ProjectVisual";

export function ProjectCard({
  project,
  index
}: {
  project: {
    slug: string;
    title: string;
    category: string;
    summary: string;
    color: string;
  };
  index: number;
}) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 46 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ delay: index * 0.05, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10, rotateX: 1.4, rotateY: -1.8 }}
    >
      <Link href={`/projects/${project.slug}`} aria-label={`Open ${project.title} project`}>
        <ProjectVisual title={project.title} color={project.color} />
        <div className="project-copy">
          <p>{project.category}</p>
          <h3>{project.title}</h3>
          <span>{project.summary}</span>
        </div>
        <div className="project-arrow">
          <ArrowUpRight size={18} />
        </div>
      </Link>
    </motion.article>
  );
}
