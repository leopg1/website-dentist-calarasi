import { Link } from 'react-router-dom'
import { Home, Mail, Phone, Stethoscope } from 'lucide-react'
import { site } from '../lib/site'
import { usePageMeta } from '../lib/seo'
import Reveal from '../components/Reveal'

function ToothIllustration() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ilustrație cu un dinte zâmbitor"
      className="relative h-36 w-36 animate-float motion-reduce:animate-none drop-shadow-lg md:h-44 md:w-44"
    >
      {/* Corpul dintelui */}
      <path
        d="M60 16C50 8 32 8 25 23c-6 13 0 26 5 39 4 11 5 42 14 42 8 0 6-26 16-26s8 26 16 26c9 0 10-31 14-42 5-13 11-26 5-39C88 8 70 8 60 16Z"
        className="fill-white stroke-azure-300"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Reflexie */}
      <path
        d="M36 30c-4 3-6.5 8-6 13"
        className="stroke-azure-200"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Ochi + zâmbet */}
      <circle cx="47" cy="47" r="3" className="fill-azure-800" />
      <circle cx="73" cy="47" r="3" className="fill-azure-800" />
      <path
        d="M50 58c3 4 7 6 10 6s7-2 10-6"
        className="stroke-azure-800"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Scântei */}
      <path
        d="m101 34 2.1 4.9 4.9 2.1-4.9 2.1L101 48l-2.1-4.9-4.9-2.1 4.9-2.1 2.1-4.9Z"
        className="fill-gold-400"
      />
      <circle cx="14" cy="52" r="3" className="fill-teal-300" />
      <circle cx="104" cy="70" r="2.5" className="fill-ember-300" />
    </svg>
  )
}

export default function NotFound() {
  usePageMeta(
    'Pagină negăsită — Smile Boutique Călărași',
    'Pagina căutată nu există. Întoarce-te la pagina principală, vezi serviciile clinicii sau sună-ne la 0724 761 608.',
  )

  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden">
      <div
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-azure-100 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-ember-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-site relative py-20 text-center">
        <Reveal>
          <div className="relative mx-auto flex h-52 max-w-md items-center justify-center md:h-60">
            <span
              className="absolute inset-0 flex select-none items-center justify-center font-display text-[150px] font-semibold leading-none text-azure-100 md:text-[180px]"
              aria-hidden="true"
            >
              404
            </span>
            <ToothIllustration />
          </div>
          <h1 className="h-display mx-auto mt-8 max-w-2xl text-4xl md:text-5xl">
            Pagina asta lipsește — ca un dinte.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-azure-900/70">
            Din fericire, la lipsuri ne pricepem. Ia-o de la pagina principală, vezi ce servicii
            facem la {site.name} sau sună-ne direct.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/" className="btn-primary">
              <Home className="h-4 w-4" aria-hidden="true" /> Înapoi la pagina principală
            </Link>
            <a href={site.phoneHref} className="btn-secondary">
              <Phone className="h-4 w-4" aria-hidden="true" /> {site.phone}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[14.5px] font-semibold text-azure-900/70">
            <Link
              to="/servicii"
              className="inline-flex items-center gap-2 transition hover:text-ember-700"
            >
              <Stethoscope className="h-4 w-4" aria-hidden="true" /> Serviciile clinicii
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 transition hover:text-ember-700"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact & programări
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
