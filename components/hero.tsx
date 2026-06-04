"use client";

import { motion } from "framer-motion";
import { DOMAIN } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { Button, WhatsAppIcon } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] scroll-mt-24 items-center overflow-hidden pt-28 pb-20 md:pt-32"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl dark:bg-teal-400/10" />
        <div className="absolute right-0 bottom-10 h-96 w-96 rounded-full bg-sage-400/20 blur-3xl dark:bg-sage-500/10" />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/10 blur-3xl" />
      </div>

      <motion.div
        className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div>
          <motion.p
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-cream-100/80 px-4 py-1.5 text-sm font-medium text-teal-800 dark:border-teal-600/40 dark:bg-teal-900/40 dark:text-sage-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
            Disponible — adquisición premium
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="font-display text-4xl leading-[1.1] text-neutral-900 sm:text-5xl md:text-6xl dark:text-cream-50"
          >
            <span className="block text-teal-700 dark:text-teal-300">{DOMAIN}</span>
            <span className="mt-2 block">— La esencia de la humanidad</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-300"
          >
            <em>Humani</em> evoca humanidad en español; <em>dad</em> añade calidez, paternidad y
            memorabilidad global. Un dominio corto, emotivo y listo para marcas que ponen a las
            personas en el centro.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <Button variant="primary" ariaLabel="Adquirir el dominio humani.dad">
              Adquirir Este Dominio
            </Button>
            <Button variant="secondary" ariaLabel="Consultar por WhatsApp">
              <WhatsAppIcon />
              Consultar
            </Button>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-6 text-sm text-neutral-500 dark:text-neutral-400"
          >
            <li className="flex items-center gap-2">
              <span className="text-amber-600 dark:text-amber-400" aria-hidden>
                ✦
              </span>
              Dominio premium verificado
            </li>
            <li className="flex items-center gap-2">
              <span className="text-amber-600 dark:text-amber-400" aria-hidden>
                ✦
              </span>
              Transferencia segura
            </li>
            <li className="flex items-center gap-2">
              <span className="text-amber-600 dark:text-amber-400" aria-hidden>
                ✦
              </span>
              Respuesta en 24h
            </li>
          </motion.ul>
        </div>

        <motion.div variants={fadeUp} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-teal-800/10 bg-gradient-to-br from-teal-700/10 via-cream-100 to-sage-300/30 p-8 shadow-2xl shadow-teal-900/10 dark:border-teal-600/20 dark:from-teal-900/40 dark:via-teal-950 dark:to-teal-800/30">
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-6xl text-teal-700 dark:text-teal-300">humani</p>
              <p className="mt-2 font-display text-5xl text-amber-700/90 dark:text-amber-400">.dad</p>
              <p className="mt-8 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                Humanidad + paternidad + identidad digital memorable
              </p>
            </div>
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-amber-400/30 blur-2xl" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-teal-500/25 blur-2xl" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
