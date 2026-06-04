"use client";

import { motion } from "framer-motion";
import { DOMAIN } from "@/lib/constants";
import { Button, WhatsAppIcon } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 dark:from-teal-600 dark:via-teal-700 dark:to-[#1a4540]" />
      <div className="grain pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-3xl px-5 text-center sm:px-8"
      >
        <h2 className="font-display text-3xl text-cream-50 sm:text-4xl md:text-5xl">
          ¿Listo para poseer {DOMAIN}?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-teal-100/90">
          Una conversación por WhatsApp es el primer paso. Respuesta personalizada, sin
          intermediarios innecesarios.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button
            variant="whatsapp"
            className="!bg-white !text-teal-900 hover:!bg-cream-100"
            ariaLabel="Contactar por WhatsApp"
          >
            <WhatsAppIcon className="!text-[#25D366]" />
            Escribir por WhatsApp
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
