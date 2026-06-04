"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { staggerContainer, scaleIn } from "@/lib/motion";
import { surface, text } from "@/lib/styles";

const values = [
  {
    title: "IA con rostro humano",
    description:
      "Plataformas de ética IA, copilotos empáticos y productos que priorizan dignidad digital.",
    icon: "◈",
  },
  {
    title: "ONGs e impacto",
    description:
      "Fundaciones, cooperativas y campañas de bien social que necesitan un nombre que inspire confianza.",
    icon: "♡",
  },
  {
    title: "Paternidad y familia",
    description:
      "Comunidades de padres, coaching parental, newsletters y marcas personales con tono cálido.",
    icon: "☀",
  },
  {
    title: "Startups human-centered",
    description:
      "SaaS B2B/B2C premium, healthtech y edtech con narrativa en español y expansión global.",
    icon: "✦",
  },
];

export function ValueProposition() {
  return (
    <Section id="valor">
      <SectionHeader
        id="valor-title"
        eyebrow="Propuesta de valor"
        title="Más que un dominio: un manifiesto de marca"
        description="humani.dad posiciona a quien lo adquiere como defensor de lo humano — tecnología, cultura o impacto — sin parecer genérico ni corporativo frío."
      />

      <motion.div
        className="grid gap-6 sm:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {values.map((item) => (
          <motion.article
            key={item.title}
            variants={scaleIn}
            className={`group rounded-3xl p-7 transition hover:shadow-lg hover:shadow-teal-900/5 dark:hover:border-white/20 ${surface.card}`}
          >
            <span
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700/10 text-xl dark:bg-white/10 ${text.accent}`}
              aria-hidden
            >
              {item.icon}
            </span>
            <h3 className={`text-xl font-semibold ${text.heading}`}>{item.title}</h3>
            <p className={`mt-2 leading-relaxed ${text.body}`}>{item.description}</p>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
