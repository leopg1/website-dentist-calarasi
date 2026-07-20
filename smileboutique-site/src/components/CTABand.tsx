import { MapPin, Phone, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../lib/site'
import Reveal from './Reveal'

type Props = {
  title?: string
  text?: string
}

/** Banda finală de conversie — folosită pe toate paginile, înaintea footerului. */
export default function CTABand({
  title = 'Fă primul pas spre zâmbetul pe care ți-l dorești',
  text = 'Programează o consultație. Îți explicăm opțiunile și pleci cu planul de tratament în mână.',
}: Props) {
  return (
    <section className="relative overflow-hidden bg-azure-950">
      {/* Watermark: „S"-ul din logo, ca semnătură de brand */}
      <svg
        viewBox="0 0 64 64"
        className="pointer-events-none absolute -bottom-24 -right-16 h-[420px] w-[420px] text-white/[0.06] md:h-[540px] md:w-[540px]"
        aria-hidden="true"
      >
        <path
          d="M40.5 19.5c-2.2-3.1-6.3-4.6-10.3-3.6-4.6 1.1-7.5 5.2-6.9 9.6.5 3.6 3.3 5.9 7.6 7.4 5 1.8 7.3 3.4 7.7 6.1.5 3.4-2.2 6.3-6.2 6.8-3.5.4-6.6-1-8.4-3.7"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M38.4 13.5c1.9 5.9 2.6 11.9 2.1 18-.5 6.1-2.2 12-5 17.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-azure-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-site section-pad relative text-center">
        <Reveal>
          <h2 className="h-display mx-auto max-w-3xl text-4xl !text-white md:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={site.phoneHref} className="btn-primary">
              <Phone className="h-4 w-4" aria-hidden="true" /> {site.phone}
            </a>
            <Link to="/contact#formular" className="btn-ghost-light">
              Cere o programare online
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] font-medium text-white/65">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden="true" />
              {site.rating}/5 · {site.reviewCount} de recenzii Google
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-teal-300" aria-hidden="true" />
              {site.addressShort} · {site.schedule}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
