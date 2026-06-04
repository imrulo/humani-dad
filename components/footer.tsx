import Link from "next/link";
import { DOMAIN } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-teal-800/10 bg-cream-50 py-12 dark:border-teal-700/30 dark:bg-teal-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-xl text-teal-800 dark:text-teal-200">{DOMAIN}</p>
          <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-400">
            Este sitio presenta el dominio como activo disponible para adquisición. No constituye
            oferta vinculante hasta acuerdo escrito entre las partes.
          </p>
        </div>

        <div className="text-sm text-neutral-600 dark:text-neutral-400">
          <p>
            Realizado por{" "}
            <Link
              href="https://github.com/imrulo"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-teal-700 underline-offset-4 hover:underline dark:text-sage-300"
            >
              imrulo.eth
            </Link>
          </p>
          <p className="mt-4">© {year} {DOMAIN}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
