import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../lib/site'
import { contactFaq } from '../lib/faq'
import { usePageMeta } from '../lib/seo'
import Reveal from '../components/Reveal'
import CTABand from '../components/CTABand'
import ContactForm from '../components/contact/ContactForm'
import FaqItem from '../components/contact/FaqItem'

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21.9v-7.4h2.5l.4-2.9h-2.9V9.7c0-.8.2-1.4 1.4-1.4h1.6V5.7c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H7.9v2.9h2.5v7.4h3.1Z" />
    </svg>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2.1 22l5.34-1.4a9.8 9.8 0 0 0 4.6 1.17h.01c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.02-5.1-2.88-6.96A9.78 9.78 0 0 0 12.04 2Zm0 17.95h-.01a8.2 8.2 0 0 1-4.16-1.14l-.3-.18-3.09.81.83-3.01-.2-.31a8.13 8.13 0 0 1-1.25-4.34c0-4.51 3.67-8.18 8.19-8.18 2.19 0 4.24.85 5.78 2.4a8.13 8.13 0 0 1 2.4 5.79c0 4.51-3.67 8.16-8.19 8.16Zm4.49-6.12c-.25-.13-1.46-.72-1.68-.8-.23-.08-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.09-.16.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.74 2.65 4.2 3.71.59.26 1.05.41 1.4.52.59.19 1.13.16 1.55.1.48-.07 1.46-.6 1.66-1.18.21-.57.21-1.07.15-1.17-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  )
}

export default function Contact() {
  usePageMeta(
    'Contact & programări — Smile Boutique, Clinică Dentară Călărași',
    'Programează-te la Smile Boutique: Str. Luceafărului, Bl. E3, parter, Călărași. Telefon și WhatsApp: 0724 761 608.',
  )

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-azure-50">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-azure-200/50 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-teal-200/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site relative py-14 text-center md:py-20">
          <Reveal>
            <p className="eyebrow">Contact & programare</p>
            <h1 className="h-display mt-3 text-4xl md:text-5xl">
              Contact — te așteptăm cu zâmbetul pregătit
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-azure-900/70">
              Sună-ne, scrie-ne pe WhatsApp sau completează formularul. Ne găsești pe Strada
              Luceafărului, în Călărași, {site.addressHint.toLowerCase()}.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Formular (primul pe mobil) + date de contact */}
      <section className="section-pad">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.05fr]">
          {/* Formular — primul în DOM, ca pe mobil să fie imediat sub hero */}
          <Reveal className="min-w-0 lg:order-2">
            <ContactForm />
          </Reveal>

          {/* Date de contact + hartă */}
          <div className="min-w-0 lg:order-1">
            <Reveal>
              <h2 className="h-display text-3xl md:text-4xl">Date de contact</h2>
            </Reveal>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Reveal className="sm:col-span-2">
                <div className="card-surface flex items-start gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ember-50 text-ember-600">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-azure-900/70">
                      Adresă
                    </h3>
                    <p className="mt-1.5 text-[15px] font-semibold leading-snug text-azure-950">
                      {site.address}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-azure-900/70">
                      {site.addressHint}.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Telefon + WhatsApp */}
              <Reveal delay={0.08} className="sm:col-span-2">
                <div className="card-surface flex h-full items-start gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-azure-900/70">
                      Telefon / programări
                    </h3>
                    <a
                      href={site.phoneHref}
                      className="mt-1.5 block text-lg font-bold text-azure-950 transition hover:text-ember-700"
                    >
                      {site.phone}
                    </a>
                    <p className="mt-1 text-[13.5px] text-azure-900/70">
                      Cel mai rapid mod de a-ți face o programare.
                    </p>
                    {/* TODO_CLIENT: de confirmat că numărul are WhatsApp Business */}
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a href={site.phoneHref} className="btn-primary">
                        <Phone className="h-4 w-4" aria-hidden="true" /> Sună acum
                      </a>
                      <a
                        href={site.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        <WhatsAppIcon className="h-4 w-4" /> Scrie-ne pe WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="card-surface flex h-full items-start gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-azure-50 text-azure-600">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-azure-900/70">
                      E-mail
                    </h3>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-1.5 block break-all text-[15px] font-semibold text-azure-950 transition hover:text-ember-700"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="card-surface flex h-full items-start gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ember-50 text-ember-600">
                    <FacebookIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-azure-900/70">
                      Facebook
                    </h3>
                    <a
                      href={site.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-azure-900/80 transition hover:text-ember-700"
                    >
                      Clinica Dentara Smileboutique
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <p className="mt-1 text-[13.5px] text-azure-900/70">
                      Cazuri clinice și noutăți din cabinet.
                    </p>
                  </div>
                </div>
                {/* TODO_CLIENT: clinica are Instagram, dar URL-ul nu e public — de cerut și adăugat aici. */}
              </Reveal>
            </div>

            {/* Program pe zile — ture alternante */}
            {/* TODO_CLIENT: sursele publice se contrazic asupra programului — de confirmat înainte de lansare */}
            <Reveal delay={0.1} className="mt-6">
              <div className="card-surface p-6">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-azure-50 text-gold-500">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-azure-900/70">
                      Program
                    </h3>
                    <p className="mt-1 text-[15px] font-semibold text-azure-950">
                      Lucrăm în ture alternante — verifică ziua
                    </p>
                  </div>
                </div>

                <dl className="mt-5 divide-y divide-azure-100 border-t border-azure-100">
                  {site.scheduleDays.map((d) => {
                    const closed = d.hours.toLowerCase().startsWith('închis')
                    return (
                      <div
                        key={d.day}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="text-[15px] font-semibold text-azure-950">{d.day}</dt>
                        <dd
                          className={`text-[15px] tabular-nums ${
                            closed ? 'text-azure-900/45' : 'font-semibold text-azure-900/85'
                          }`}
                        >
                          {d.hours}
                        </dd>
                      </div>
                    )
                  })}
                </dl>

                <p className="mt-4 text-[13.5px] leading-relaxed text-azure-900/60">
                  {site.scheduleNote}.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="mt-6">
              <iframe
                src={site.mapsEmbed}
                title={`Harta ${site.name} — ${site.addressShort}`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-video w-full rounded-3xl border-0 shadow-soft"
              />
              <a
                href={site.mapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-bold text-ember-600 transition hover:text-ember-700"
              >
                Deschide în Google Maps <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Întrebări frecvente — obiecțiile de dinaintea programării */}
      <section className="pb-16 md:pb-20">
        <div className="container-site max-w-4xl">
          <Reveal>
            <h2 className="h-display text-center text-3xl md:text-4xl">
              Întrebări puse des la telefon
            </h2>
          </Reveal>
          <div className="mt-8 space-y-3.5">
            {contactFaq.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.05}>
                <FaqItem question={item.q}>{item.a}</FaqItem>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Urgențe */}
      <section className="pb-16 md:pb-20">
        <div className="container-site">
          <Reveal>
            <div className="isolate relative overflow-hidden rounded-3xl border border-ember-100 bg-ember-50 px-6 py-12 text-center md:px-16 md:py-16">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ember-200/50 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-azure-200/40 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="eyebrow justify-center">Urgențe</p>
                <h2 className="h-display mt-3 text-3xl md:text-4xl">Te doare un dinte acum?</h2>
                <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-azure-900/75">
                  Sună-ne în timpul programului și îți spunem imediat când te putem primi.
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-6 inline-flex items-center gap-3 font-display text-4xl font-semibold text-ember-600 transition hover:text-ember-700 md:text-5xl"
                >
                  <Phone className="h-8 w-8 md:h-9 md:w-9" aria-hidden="true" /> {site.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Hai să vorbim despre zâmbetul tău"
        text="Scrie-ne pe WhatsApp sau lasă-ne un mesaj în formular — stabilim împreună ora potrivită."
      />
    </>
  )
}
