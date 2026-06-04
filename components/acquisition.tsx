"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button, WhatsAppIcon } from "@/components/ui/button";

export function Acquisition() {
  return (
    <Section id="adquirir" className="bg-teal-800/5 dark:bg-teal-900/40">
      <SectionHeader
        id="adquirir-title"
        eyebrow="Adquisición"
        title="Inversión alineada con dominios premium"
        description="Rango orientativo en cuatro cifras medias a cinco cifras bajas (USD). Ofertas serias y transferencia coordinada con escrow si lo desea el comprador."
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mx-auto max-w-2xl rounded-[2rem] border border-teal-700/20 bg-cream-50 p-10 text-center shadow-xl shadow-teal-900/10 dark:border-teal-600/30 dark:bg-teal-950/80"
      >
        <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase dark:text-sage-300">
          Precio
        </p>
        <p className="mt-3 font-display text-3xl text-neutral-900 sm:text-4xl dark:text-cream-50">
          Medio cuatro — bajo cinco cifras
        </p>
        <p className="mt-2 text-lg text-neutral-600 dark:text-neutral-300">
          (USD) o{" "}
          <span className="font-semibold text-teal-800 dark:text-teal-200">Make Offer</span>
        </p>
        <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
          Consulte disponibilidad, historial y condiciones de transferencia por WhatsApp.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button variant="whatsapp" ariaLabel="Hacer oferta por WhatsApp">
            <WhatsAppIcon />
            Hacer Oferta
          </Button>
          <Button variant="primary" ariaLabel="Adquirir dominio humani.dad">
            Adquirir Este Dominio
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
