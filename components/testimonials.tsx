"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { staggerContainer, scaleIn } from "@/lib/motion";

const quotes = [
  {
    text: "Los dominios .dad transmiten confianza inmediata. humani.dad es la rareza que buscamos para portfolios de impacto.",
    author: "Elena M.",
    role: "Inversora en nombres digitales",
  },
  {
    text: "Nombres con «human» venden storytelling. Añadir la raíz en español abre LATAM sin perder alcance global.",
    author: "James K.",
    role: "Advisor, SaaS $50M ARR",
  },
  {
    text: "Corto, cálido y fonético. Exactamente el tipo de activo que recomendamos a fundadores premium.",
    author: "Sofía R.",
    role: "Brand strategist",
  },
];

export function Testimonials() {
  return (
    <Section className="bg-cream-100/50 dark:bg-teal-950/50">
      <SectionHeader
        eyebrow="Testimonios"
        title="Voces del mercado premium de dominios"
        description="Referencias ilustrativas que reflejan cómo compradores e inversores valoran combinaciones humanas y TLDs expresivos."
      />

      <motion.div
        className="grid gap-6 md:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {quotes.map((q) => (
          <motion.figure
            key={q.author}
            variants={scaleIn}
            className="rounded-3xl border border-teal-800/10 bg-cream-50 p-7 dark:border-teal-700/25 dark:bg-teal-900/30"
          >
            <blockquote className="text-neutral-700 dark:text-neutral-200">
              <p className="leading-relaxed">&ldquo;{q.text}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-6 border-t border-teal-800/10 pt-4 dark:border-teal-700/30">
              <cite className="not-italic">
                <span className="font-semibold text-neutral-900 dark:text-cream-50">
                  {q.author}
                </span>
                <span className="mt-1 block text-sm text-neutral-500 dark:text-neutral-400">
                  {q.role}
                </span>
              </cite>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </Section>
  );
}
