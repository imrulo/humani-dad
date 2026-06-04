"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { surface, text } from "@/lib/styles";
import { Button, WhatsAppIcon } from "@/components/ui/button";

export function Acquisition() {
  return (
    <Section id="adquirir" className={surface.section}>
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
        className={`mx-auto max-w-2xl rounded-[2rem] p-10 text-center shadow-xl shadow-teal-900/10 dark:shadow-black/30 ${surface.raised}`}
      >
        <p className={`text-sm font-semibold tracking-widest uppercase ${text.label}`}>
          Precio
        </p>
        <p className={`mt-3 font-display text-3xl sm:text-4xl ${text.heading}`}>
          Medio cuatro — bajo cinco cifras
        </p>
        <p className={`mt-2 text-lg ${text.body}`}>
          (USD) o <span className={`font-semibold ${text.accent}`}>Make Offer</span>
        </p>
        <p className={`mt-4 text-sm ${text.muted}`}>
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
