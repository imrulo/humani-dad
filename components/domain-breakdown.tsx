"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { staggerContainer, scaleIn } from "@/lib/motion";
import { surface, text } from "@/lib/styles";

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
    <Section id="por-que" className={surface.section}>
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
            className={`rounded-3xl p-8 shadow-sm dark:shadow-none ${surface.card}`}
          >
            <div
              className={`mb-4 inline-block rounded-2xl bg-gradient-to-r ${part.accent} px-4 py-2 font-display text-2xl text-white`}
            >
              {part.word}
            </div>
            <p className={text.body}>{part.meaning}</p>
          </motion.article>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`mt-12 rounded-3xl border border-dashed p-8 text-center ${surface.raised}`}
      >
        <p className={`font-display text-3xl ${text.accent}`}>
          humani + dad = humanidad con alma
        </p>
        <p className={`mx-auto mt-3 max-w-2xl ${text.body}`}>
          Pronunciable en español e inglés. Corto, fonético y con gancho emocional — tres pilares de
          brandability en dominios de cinco figuras.
        </p>
      </motion.div>
    </Section>
  );
}
