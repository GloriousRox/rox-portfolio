"use client";

import { useEffect, useRef } from "react";

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let animation = 0;
    const particles = Array.from({ length: 74 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.00018 + Math.random() * 0.00042,
      size: 0.7 + Math.random() * 2.1,
      phase: index * 0.38
    }));

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      frame += 1;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const gradient = context.createRadialGradient(
        window.innerWidth * 0.68,
        window.innerHeight * 0.2,
        0,
        window.innerWidth * 0.68,
        window.innerHeight * 0.2,
        window.innerWidth * 0.75
      );
      gradient.addColorStop(0, "rgba(34, 117, 255, 0.13)");
      gradient.addColorStop(0.42, "rgba(53, 243, 255, 0.04)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, window.innerWidth, window.innerHeight);

      particles.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += Math.sin(frame * 0.006 + particle.phase) * 0.00013;
        if (particle.y < -0.05) particle.y = 1.05;
        if (particle.x < -0.05) particle.x = 1.05;
        if (particle.x > 1.05) particle.x = -0.05;
        const alpha = 0.22 + Math.sin(frame * 0.018 + particle.phase) * 0.15;
        context.beginPath();
        context.fillStyle = `rgba(74, 226, 255, ${alpha})`;
        context.shadowColor = "rgba(53, 243, 255, 0.55)";
        context.shadowBlur = 16;
        context.arc(
          particle.x * window.innerWidth,
          particle.y * window.innerHeight,
          particle.size,
          0,
          Math.PI * 2
        );
        context.fill();
      });
      context.shadowBlur = 0;
      animation = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
