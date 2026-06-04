import Link from "next/link";
import { DOMAIN } from "@/lib/constants";
import { surface, text } from "@/lib/styles";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={`border-t border-[var(--border)] py-12 ${surface.section}`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className={`font-display text-xl ${text.accent}`}>{DOMAIN}</p>
          <p className={`mt-2 max-w-sm text-sm ${text.body}`}>
            Este sitio presenta el dominio como activo disponible para adquisición. No constituye
            oferta vinculante hasta acuerdo escrito entre las partes.
          </p>
        </div>

        <div className={`text-sm ${text.body}`}>
          <p>
            Realizado por{" "}
            <Link
              href="https://github.com/imrulo"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-medium underline-offset-4 hover:underline ${text.label}`}
            >
              imrulo.eth
            </Link>
          </p>
          <p className={`mt-4 ${text.muted}`}>© {year} {DOMAIN}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
