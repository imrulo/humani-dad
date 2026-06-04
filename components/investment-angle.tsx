"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { surface, text } from "@/lib/styles";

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
          <div key={stat.label} className={`rounded-2xl p-6 ${surface.card}`}>
            <p className={`text-sm font-medium ${text.muted}`}>{stat.label}</p>
            <p className={`mt-2 font-display text-2xl ${text.accent}`}>{stat.value}</p>
            <p className={`mt-1 text-sm ${text.body}`}>{stat.detail}</p>
          </div>
        ))}
      </motion.div>

      <motion.blockquote
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className={`mt-12 border-l-4 border-teal-600 pl-6 text-lg italic dark:border-accent ${text.body}`}
      >
        «En un mercado saturado de nombres genéricos, humani.dad suena a promesa — no a
        plantilla. Eso es lo que separa un dominio de cinco cifras de uno olvidable.»
      </motion.blockquote>
    </Section>
  );
}
