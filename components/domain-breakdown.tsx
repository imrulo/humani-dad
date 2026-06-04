"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { staggerContainer, scaleIn } from "@/lib/motion";

const parts = [
  {
    word: "humani",
    meaning: "Raíz de humanidad en español — empatía, comunidad, propósito.",
    accent: "from-teal-600 to-teal-800",
  },
  {
    word: "dad",
    meaning: "Extensión .dad: calidez, legado, cuidado y diferenciación global.",
    accent: "from-amber-500 to-amber-700",
  },
];

export function DomainBreakdown() {
  return (
    <Section id="por-que" className="bg-cream-100/50 dark:bg-surface-alt/40">
      <SectionHeader
        id="por-que-title"
        eyebrow="Anatomía del dominio"
        title="Un juego de palabras que vende por sí solo"
        description="humani.dad condensa una narrativa bilingüe: cercanía latina y extensión moderna con personalidad. Ideal para storytelling de marca desde el primer clic."
      />

      <motion.div
        className="grid gap-6 md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {parts.map((part) => (
          <motion.article
            key={part.word}
            variants={scaleIn}
            className="card-surface rounded-3xl border border-teal-800/10 bg-cream-50 p-8 shadow-sm dark:shadow-none"
          >
            <div
              className={`mb-4 inline-block rounded-2xl bg-gradient-to-r ${part.accent} px-4 py-2 font-display text-2xl text-white`}
            >
              {part.word}
            </div>
            <p className="text-neutral-700 dark:text-muted">{part.meaning}</p>
          </motion.article>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 rounded-3xl border border-dashed border-teal-700/25 bg-gradient-to-r from-teal-700/5 to-sage-400/10 p-8 text-center dark:border-sage-400/30 dark:from-teal-500/10 dark:to-sage-500/10"
      >
        <p className="font-display text-3xl text-teal-800 dark:text-teal-200">
          humani + dad = humanidad con alma
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-neutral-600 dark:text-muted">
          Pronunciable en español e inglés. Corto, fonético y con gancho emocional — tres pilares de
          brandability en dominios de cinco figuras.
        </p>
      </motion.div>
    </Section>
  );
}
