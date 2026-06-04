"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { staggerContainer, scaleIn } from "@/lib/motion";
import { surface, text } from "@/lib/styles";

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
    <Section className={surface.section}>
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
            className={`rounded-3xl p-7 ${surface.card}`}
          >
            <blockquote className={text.body}>
              <p className="leading-relaxed">&ldquo;{q.text}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-6 border-t border-[var(--border)] pt-4">
              <cite className="not-italic">
                <span className={`font-semibold ${text.heading}`}>{q.author}</span>
                <span className={`mt-1 block text-sm ${text.muted}`}>{q.role}</span>
              </cite>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </Section>
  );
}
