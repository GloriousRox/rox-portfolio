"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/site-data";

export function TestimonialsCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="testimonial-shell">
      {testimonials.map((testimonial, index) => (
        <motion.figure
          key={testimonial.name}
          className={`testimonial ${active === index ? "is-active" : ""}`}
          animate={{
            opacity: active === index ? 1 : 0.2,
            scale: active === index ? 1 : 0.96,
            x: `${(index - active) * 18}%`
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
          <figcaption>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.role}</span>
          </figcaption>
        </motion.figure>
      ))}
      <div className="testimonial-dots" aria-label="Testimonials">
        {testimonials.map((item, index) => (
          <button
            key={item.name}
            className={active === index ? "is-active" : ""}
            onClick={() => setActive(index)}
            aria-label={`Show testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
