import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Film, Wrench } from "lucide-react";
import { Header } from "@/components/Header";
import { ParticleField } from "@/components/ParticleField";
import { ProjectVisual } from "@/components/ProjectVisual";
import { projects } from "@/lib/site-data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? `${project.title} | RoX Portfolio` : "Project | RoX Portfolio",
    description: project?.summary
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <ParticleField />
      <Header />
      <main className="project-page">
        <Link href="/#projects" className="back-link">
          <ArrowLeft size={18} />
          Back to portfolio
        </Link>
        <section className="project-hero">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <ProjectVisual title={project.title} color={project.color} />
        </section>
        <section className="project-detail-grid">
          <article>
            <Film />
            <h2>Embedded Videos</h2>
            <div className="video-placeholder">Gameplay video placeholder</div>
          </article>
          <article>
            <CheckCircle2 />
            <h2>Features</h2>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
          <article>
            <Wrench />
            <h2>Technologies Used</h2>
            <ul>
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </article>
          <article className="wide-card">
            <h2>Development Process</h2>
            <p>{project.process}</p>
            <h2>Challenges Solved</h2>
            <p>{project.challenges}</p>
            <h2>Future Improvements</h2>
            <p>{project.future}</p>
          </article>
        </section>
      </main>
    </>
  );
}
