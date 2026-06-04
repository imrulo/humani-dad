import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/constants";

type ButtonVariant = "primary" | "secondary" | "whatsapp" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-teal-700 text-cream-50 shadow-lg shadow-teal-900/20 hover:bg-teal-800 focus-visible:ring-teal-600 dark:bg-white dark:text-[#0f1312] dark:shadow-none dark:hover:bg-zinc-100",
  secondary:
    "border border-teal-700/30 bg-cream-50/80 text-teal-800 hover:border-teal-700/50 hover:bg-cream-100 focus-visible:ring-teal-600 dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-white/40 dark:hover:bg-white/10",
  whatsapp:
    "bg-[#25D366] text-white shadow-lg shadow-emerald-900/25 hover:bg-[#20BD5A] focus-visible:ring-[#25D366]",
  ghost:
    "text-teal-800 hover:bg-teal-700/10 dark:text-body dark:hover:bg-white/10",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50 dark:focus-visible:ring-white/50 dark:focus-visible:ring-offset-background";

type ButtonProps = {
  variant?: ButtonVariant;
  href?: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

export function Button({
  variant = "primary",
  href = WHATSAPP_URL,
  external = true,
  className = "",
  children,
  ariaLabel,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
