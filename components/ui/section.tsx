"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabelledBy?: string;
};

export function Section({
  id,
  className = "",
  children,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative scroll-mt-24 py-20 md:py-28 ${className}`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className="mx-auto w-full max-w-6xl px-5 sm:px-8"
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <header className="mb-12 max-w-3xl md:mb-16">
      {eyebrow && (
        <p className="mb-3 text-sm font-medium tracking-wide text-teal-700 uppercase dark:text-sage-300">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-display text-3xl leading-tight text-neutral-900 sm:text-4xl md:text-5xl dark:text-cream-50"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          {description}
        </p>
      )}
    </header>
  );
}
