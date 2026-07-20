import { Link } from 'react-router-dom'

/**
 * Marca Smile Boutique — interpretare vectorială a semnalisticii din clinică:
 * un „S" stilizat sub formă de dinte, traversat de accentul roșu (sonda) din logo.
 *
 * TODO_CLIENT: aceasta este o reconstrucție după fotografia semnalisticii
 * (`/media/brand/logo-semnalistica.jpg`). Când clinica furnizează logo-ul
 * vectorial oficial (SVG/AI/EPS), înlocuiți conținutul <svg> de mai jos.
 */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5"
      aria-label="Smile Boutique — Acasă"
    >
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect
          width="64"
          height="64"
          rx="16"
          fill={light ? 'rgba(255,255,255,0.12)' : '#12263F'}
        />
        {/* „S"-ul-dinte: două curbe care se închid una în cealaltă */}
        <path
          d="M40.5 19.5c-2.2-3.1-6.3-4.6-10.3-3.6-4.6 1.1-7.5 5.2-6.9 9.6.5 3.6 3.3 5.9 7.6 7.4 5 1.8 7.3 3.4 7.7 6.1.5 3.4-2.2 6.3-6.2 6.8-3.5.4-6.6-1-8.4-3.7"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Accentul roșu vertical din logo */}
        <path
          d="M38.4 13.5c1.9 5.9 2.6 11.9 2.1 18-.5 6.1-2.2 12-5 17.4"
          fill="none"
          stroke="#D0202A"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      <span className="leading-none">
        <span
          className={`block font-display text-[25px] font-semibold tracking-tight ${
            light ? 'text-white' : 'text-azure-950'
          }`}
        >
          Smile <span className="text-ember-600">Boutique</span>
        </span>
        <span
          className={`mt-0.5 block text-[10px] font-bold uppercase tracking-[0.3em] ${
            light ? 'text-white/70' : 'text-azure-500'
          }`}
        >
          Clinică Dentară · Călărași
        </span>
      </span>
    </Link>
  )
}
