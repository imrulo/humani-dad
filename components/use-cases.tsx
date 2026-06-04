"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { staggerContainer, scaleIn } from "@/lib/motion";
import { surface, text } from "@/lib/styles";

const cases = [
  {
    title: "Ética e IA responsable",
    tag: "AI Ethics",
    description: "Políticas, auditorías y educación sobre sistemas alineados con valores humanos.",
  },
  {
    title: "Tecnología centrada en personas",
    tag: "Human-Centered Tech",
    description: "Design ops, research studios y consultoras de experiencia con alma latina.",
  },
  {
    title: "ONG y filantropía",
    tag: "NGO",
    description: "Captación de fondos, storytelling y hubs de voluntariado con nombre memorable.",
  },
  {
    title: "Marca personal premium",
    tag: "Personal Brand",
    description: "Creadores, speakers y fundadores que quieren un hogar digital distintivo.",
  },
  {
    title: "Medios y newsletter",
    tag: "Media",
    description: "Publicaciones sobre cultura, cuidado y futuro del trabajo con tono cálido.",
  },
  {
    title: "Ventures de impacto",
    tag: "Impact",
    description: "VCs, aceleradoras y estudios que invierten en lo humano a escala global.",
  },
];

export function UseCases() {
  return (
    <Section className={surface.section}>
      <SectionHeader
        eyebrow="Casos de uso"
        title="Seis caminos claros para monetizar la narrativa"
        description="Cada tarjeta representa un vertical probado donde dominios emotivos y cortos generan prima de marca y conversión."
      />

      <motion.div
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {cases.map((item) => (
          <motion.article
            key={item.title}
            variants={scaleIn}
            className={`flex flex-col rounded-2xl p-6 ${surface.card}`}
          >
            <span
              className={`mb-3 w-fit rounded-full bg-sage-400/25 px-3 py-1 text-xs font-semibold tracking-wide uppercase dark:bg-white/10 ${text.label}`}
            >
              {item.tag}
            </span>
            <h3 className={`text-lg font-semibold ${text.heading}`}>{item.title}</h3>
            <p className={`mt-2 flex-1 text-sm leading-relaxed ${text.body}`}>
              {item.description}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
