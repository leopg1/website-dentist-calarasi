import { ExternalLink } from 'lucide-react'
import { usePageMeta } from '../lib/seo'
import { site, testimonials } from '../lib/site'
import CTABand from '../components/CTABand'
import Reveal from '../components/Reveal'
import Stars from '../components/cazuri/Stars'

/**
 * Multe recenzii publice ale clinicii nu au nume de autor vizibil. Nu inventăm
 * nume: recenziile fără autor sunt afișate ca citate neatribuite, cu sursa
 * menționată (Google, recomanddentist.ro etc.).
 */
const ANONIM = 'Pacient Smile Boutique'

/** Celelalte platforme pe care clinica e evaluată public. */
const platforme = [
  { name: 'Google', rating: site.rating, detail: `${site.reviewCount} de recenzii` },
  { name: 'citymaps.ro', rating: '', detail: '61 de opinii' },
  { name: 'medatlas.ro', rating: '4,7', detail: 'din 5' },
  { name: 'recomanddentist.ro', rating: '4,7', detail: 'din 5' },
]

export default function Testimoniale() {
  usePageMeta(
    'Testimoniale — Recenzii pacienți | Smile Boutique Călărași',
    'Ce spun pacienții despre Smile Boutique: 4,8 din 5 stele din 89 de recenzii Google, plus evaluări pe citymaps.ro, medatlas.ro și recomanddentist.ro.',
  )

  return (
    <>
      {/* Hero cu rating mare */}
      <section className="relative overflow-hidden bg-azure-50">
        <div
          className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-azure-200/50 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-teal-200/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site relative py-16 text-center md:py-24">
          <Reveal>
            <p className="eyebrow">Testimoniale</p>
            <h1 className="h-display mx-auto mt-4 max-w-3xl text-4xl md:text-[56px]">
              Ce spun pacienții despre noi
            </h1>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
              <p className="font-display bg-gradient-to-r from-azure-600 to-ember-600 bg-clip-text text-8xl font-semibold leading-none text-transparent md:text-9xl">
                {site.rating}
              </p>
              <div className="flex flex-col items-center gap-2.5 sm:items-start">
                <Stars starClassName="h-6 w-6" />
                <p className="text-[15px] font-semibold text-azure-900/70">
                  din {site.reviewCount} de recenzii pe Google
                </p>
              </div>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-azure-900/75">
              Câteva dintre ele sunt mai jos, redate așa cum au fost scrise. Le poți verifica oricând, la
              sursă, pe fișa Google a clinicii din Călărași.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Grilă masonry cu recenzii */}
      <section className="section-pad">
        <div className="container-site">
          <h2 className="sr-only">Recenziile pacienților</h2>
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
            {testimonials.map((t, i) => {
              /* Două carduri închise la culoare — puncte de ancorare vizuală în grilă. */
              const dark = i === 1 || i === 6
              const anonim = t.author === ANONIM
              return (
                <Reveal key={`${t.source}-${i}`} delay={Math.min(i * 0.05, 0.25)} className="mb-6 break-inside-avoid">
                  <figure
                    className={`relative rounded-3xl p-7 transition hover:-translate-y-1 ${
                      dark ? 'bg-azure-950 shadow-soft' : 'card-surface'
                    }`}
                  >
                    <span
                      className={`pointer-events-none absolute right-6 top-2 select-none font-display text-7xl leading-none ${
                        dark ? 'text-white/10' : 'text-azure-100'
                      }`}
                      aria-hidden="true"
                    >
                      „
                    </span>
                    <Stars />
                    <blockquote
                      className={`relative mt-4 text-[15.5px] leading-relaxed ${
                        dark ? 'text-white/90' : 'text-azure-900/80'
                      }`}
                    >
                      „{t.text}"
                    </blockquote>
                    <figcaption
                      className={`mt-5 flex items-center gap-3 border-t pt-4 ${
                        dark ? 'border-white/15' : 'border-azure-100'
                      }`}
                    >
                      {anonim ? (
                        /* Fără nume public → citat neatribuit, doar cu sursa. */
                        <span
                          className={`text-[12.5px] font-medium ${
                            dark ? 'text-white/60' : 'text-azure-900/70'
                          }`}
                        >
                          Recenzie publicată pe {t.source}
                        </span>
                      ) : (
                        <>
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold ${
                              dark ? 'bg-white/10 text-white' : 'bg-azure-100 text-azure-700'
                            }`}
                            aria-hidden="true"
                          >
                            {t.author.charAt(0)}
                          </span>
                          <span>
                            <span
                              className={`block text-[14.5px] font-bold ${
                                dark ? 'text-white' : 'text-azure-950'
                              }`}
                            >
                              {t.author}
                            </span>
                            <span
                              className={`block text-[12.5px] font-medium ${
                                dark ? 'text-white/60' : 'text-azure-900/70'
                              }`}
                            >
                              Recenzie {t.source}
                            </span>
                          </span>
                        </>
                      )}
                    </figcaption>
                  </figure>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Unde mai suntem evaluați */}
      <section className="pb-4">
        <div className="container-site">
          <Reveal>
            <h2 className="h-display text-center text-3xl md:text-4xl">Ne găsești evaluați și aici</h2>
            <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed text-azure-900/70">
              Pe lângă Google, clinica apare în directoarele medicale unde pacienții lasă păreri.
            </p>
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {platforme.map((p, i) => (
              <Reveal key={p.name} delay={Math.min(i * 0.07, 0.21)} className="h-full">
                <div className="card-surface flex h-full flex-col items-center justify-center px-6 py-8 text-center">
                  {p.rating ? (
                    <p className="font-display text-4xl font-semibold leading-none text-azure-950">
                      {p.rating}
                      <span className="text-gold-500" aria-hidden="true">
                        ★
                      </span>
                    </p>
                  ) : (
                    <Stars starClassName="h-5 w-5" />
                  )}
                  <p className="mt-3 text-[15px] font-bold text-azure-950">{p.name}</p>
                  <p className="mt-1 text-[13px] font-medium text-azure-900/70">{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA recenzie Google */}
      <section className="section-pad">
        <div className="container-site">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-azure-100 bg-azure-50 px-6 py-12 text-center md:py-16">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ember-200/40 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <Stars starClassName="h-5 w-5" className="justify-center" />
                <h2 className="h-display mx-auto mt-5 max-w-2xl text-3xl md:text-4xl">
                  Ai fost la noi? Lasă-ne o recenzie
                </h2>
                <p className="mx-auto mt-4 max-w-xl leading-relaxed text-azure-900/70">
                  Părerea ta contează pentru noi — și ajută alți pacienți din Călărași să ne găsească mai
                  ușor.
                </p>
                <a href={site.mapsQuery} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                  Vezi-ne pe Google
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Notă despre redarea citatelor */}
      <div className="container-site pb-14">
        <p className="mx-auto max-w-2xl text-center text-[12.5px] leading-relaxed text-azure-900/70">
          Citatele sunt preluate din recenziile publice ale clinicii (Google și directoare medicale).
          Diacriticele și punctuația au fost ușor normalizate pentru afișarea pe site, fără modificarea
          sensului. Acolo unde autorul nu apare public, recenzia este redată fără nume — nu atribuim recenzii
          unor persoane pe care nu le putem identifica.
        </p>
      </div>

      <CTABand
        title="Pacienții din recenzii au început exact ca tine"
        text="Cu un telefon. Sună-ne sau trimite-ne o cerere de programare."
      />
    </>
  )
}
