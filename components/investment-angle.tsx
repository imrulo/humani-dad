"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";

const stats = [
  { label: "Caracteres", value: "10", detail: "Antes del TLD — ultra corto" },
  { label: "Mercado", value: "ES + Global", detail: "Español nativo, inglés fluido" },
  { label: "TLD", value: ".dad", detail: "Memorable y conversacional" },
  { label: "Posicionamiento", value: "$50k+", detail: "Estética SaaS premium" },
];

export function InvestmentAngle() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Ángulo de inversión"
        title="Activo digital con valor comercial y emocional"
        description="Los dominios premium combinan escasez, fonética y narrativa. humani.dad destaca en portfolios de inversores que buscan activos con historia lista para contar."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-amber-600/15 bg-gradient-to-b from-amber-50/80 to-cream-50 p-6 dark:border-amber-500/20 dark:from-amber-950/20 dark:to-teal-900/30"
          >
            <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              {stat.label}
            </p>
            <p className="mt-2 font-display text-2xl text-teal-800 dark:text-teal-200">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{stat.detail}</p>
          </div>
        ))}
      </motion.div>

      <motion.blockquote
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-12 border-l-4 border-teal-600 pl-6 text-lg italic text-neutral-700 dark:border-teal-400 dark:text-neutral-200"
      >
        «En un mercado saturado de nombres genéricos, humani.dad suena a promesa — no a
        plantilla. Eso es lo que separa un dominio de cinco cifras de uno olvidable.»
      </motion.blockquote>
    </Section>
  );
}
