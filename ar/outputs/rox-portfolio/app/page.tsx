"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { AtSign, Gamepad2, Github, Instagram, MessageCircle, Play, Sparkles } from "lucide-react";
import { CinematicIntro } from "@/components/CinematicIntro";
import { ContactForm } from "@/components/ContactForm";
import { CustomCursor } from "@/components/CustomCursor";
import { Header } from "@/components/Header";
import { MagneticButton } from "@/components/MagneticButton";
import { ParticleField } from "@/components/ParticleField";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionReveal } from "@/components/SectionReveal";
import { SkillCard } from "@/components/SkillCard";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { projects, services, skills, stats } from "@/lib/site-data";

export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 180]);
  const heroOpacity = useTransform(scrollY, [0, 720], [1, 0.18]);

  return (
    <>
      <CinematicIntro />
      <CustomCursor />
      <ParticleField />
      <Header />
      <main>
        <section className="hero" id="home">
          <motion.div className="hero-lighting" style={{ y: heroY, opacity: heroOpacity }} />
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 44, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 2.08, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow">Roblox Developer</p>
            <h1>RoX</h1>
            <p className="hero-tagline">
              Building polished Roblox experiences through scripting, game design, visual effects, UI, and creativity.
            </p>
            <p className="hero-roles">Scripter • Game Designer • UI Designer • Builder • Video Editor</p>
            <div className="hero-actions">
              <MagneticButton href="#projects">
                <Play size={18} />
                View Portfolio
              </MagneticButton>
              <MagneticButton href="#contact" variant="secondary">
                Contact
              </MagneticButton>
            </div>
          </motion.div>
          <div className="hero-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </section>

        <section className="section about-section" id="about">
          <SectionReveal className="section-heading">
            <p className="eyebrow">About RoX</p>
            <h2>Studio-level craft for Roblox worlds that feel finished.</h2>
          </SectionReveal>
          <div className="about-grid">
            <SectionReveal className="about-card">
              <Sparkles size={24} />
              <h3>Premium Gameplay Feel</h3>
              <p>
                RoX builds polished Roblox experiences with attention to gameplay clarity, visual feedback, performance,
                and user experience from the first prototype to the final release.
              </p>
            </SectionReveal>
            <SectionReveal className="about-card" delay={0.08}>
              <Gamepad2 size={24} />
              <h3>Creative Technical Direction</h3>
              <p>
                Scripting, systems design, UI, VFX, building, and editing come together as one cohesive player-facing
                product, not a pile of disconnected features.
              </p>
            </SectionReveal>
          </div>
        </section>

        <section className="section" id="skills">
          <SectionReveal className="section-heading wide">
            <p className="eyebrow">Capabilities</p>
            <h2>Cinematic skill cards with measurable strengths.</h2>
          </SectionReveal>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <SkillCard key={skill.name} {...skill} index={index} />
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <SectionReveal className="section-heading wide">
            <p className="eyebrow">Featured Projects</p>
            <h2>Playable systems, polished interfaces, and Roblox experiences built to scale.</h2>
          </SectionReveal>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </section>

        <section className="section" id="services">
          <SectionReveal className="section-heading">
            <p className="eyebrow">Services</p>
            <h2>Focused production support for ambitious Roblox creators.</h2>
          </SectionReveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <SectionReveal className="service-card" key={service} delay={index * 0.035}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{service}</h3>
                <p>Premium execution, clean communication, and production-ready details.</p>
              </SectionReveal>
            ))}
          </div>
        </section>

        <section className="stats-band" aria-label="RoX statistics">
          {stats.map((stat) => (
            <SectionReveal className="stat" key={stat.label}>
              <AnimatedCounter value={stat.value} />
              <span>{stat.label}</span>
            </SectionReveal>
          ))}
        </section>

        <section className="section testimonials-section">
          <SectionReveal className="section-heading">
            <p className="eyebrow">Testimonials</p>
            <h2>Trusted by teams who care about polish.</h2>
          </SectionReveal>
          <TestimonialsCarousel />
        </section>

        <section className="section contact-section" id="contact">
          <SectionReveal className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Bring RoX into your next Roblox project.</h2>
          </SectionReveal>
          <div className="contact-grid">
            <SectionReveal className="social-panel">
              <a href="https://discord.com" aria-label="Discord">
                <MessageCircle /> Discord
              </a>
              <a href="https://www.roblox.com" aria-label="Roblox">
                <Gamepad2 /> Roblox
              </a>
              <a href="https://www.instagram.com" aria-label="Instagram">
                <Instagram /> Instagram
              </a>
              <a href="mailto:hello@rox.dev" aria-label="Email">
                <AtSign /> Email
              </a>
              <a href="https://github.com" aria-label="GitHub">
                <Github /> GitHub
              </a>
            </SectionReveal>
            <SectionReveal delay={0.08}>
              <ContactForm />
            </SectionReveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <span>RoX</span>
        <p>© 2026 RoX. Crafted for polished Roblox experiences.</p>
      </footer>
    </>
  );
}
